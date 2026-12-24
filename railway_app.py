"""Serve the bundled frontend and API on a single Railway service."""
import os
from pathlib import Path

from fastapi.staticfiles import StaticFiles
from starlette.datastructures import Headers
from starlette.exceptions import HTTPException

if os.getenv('RAILWAY_ENVIRONMENT_ID') and not (
    os.getenv('DATABASE_URL') or os.getenv('POSTGRES_URL') or Path('/data').is_mount()
):
    raise RuntimeError('Attach a Railway volume at /data before starting PreClinic.')

from app import PUBLIC, app

class ClinicAssets(StaticFiles):
    async def get_response(self, path, scope):
        if not (path.startswith('preclinic-authored-') and path.endswith('.glb')):
            return await super().get_response(path, scope)

        headers = Headers(scope=scope)
        accepted = {}
        for encoding in headers.get('accept-encoding', '').lower().split(','):
            name, _, parameter = encoding.partition(';')
            quality = parameter.strip().removeprefix('q=')
            try:
                accepted[name.strip()] = float(quality) if parameter else 1.0
            except ValueError:
                continue

        response = None
        if 'range' not in headers and accepted.get('gzip', accepted.get('*', 0)) > 0:
            try:
                response = await super().get_response(path + '.gz', scope)
            except HTTPException as error:
                if error.status_code != 404:
                    raise
            if response is not None and response.status_code != 304:
                response.headers['Content-Type'] = 'model/gltf-binary'
                response.headers['Content-Encoding'] = 'gzip'

        if response is None:
            response = await super().get_response(path, scope)
        response.headers.add_vary_header('Accept-Encoding')
        response.headers['Cache-Control'] = 'public, max-age=31536000, immutable'
        return response


app.mount('/assets', ClinicAssets(directory=PUBLIC / 'assets'), name='assets')

from api.admin import router as admin_router

app.include_router(admin_router)
