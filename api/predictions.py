"""Test forecasts are practice, never a reason to order more tests for points."""
from fastapi import HTTPException

OPTIONS = {
    'cbc': ['Low hemoglobin', 'Hemoglobin in range', 'High hemoglobin'],
    'ferritin': ['Low ferritin', 'Ferritin in range', 'High ferritin'],
    'tsh': ['Low TSH', 'TSH in range', 'High TSH'],
    'glucose': ['Both measures elevated', 'Only fasting glucose elevated', 'Neither elevated'],
    'spirometry': ['Airflow falls', 'Little change in airflow', 'Airflow improves'],
    'urinalysis': ['Glucose only among the listed markers', 'Glucose and ketones', 'No glucose detected'],
    'thyroid': ['Low TSH and high free T4', 'Both in range', 'High TSH and low free T4'],
}
READINGS = {
    'fatigue-01': {
        'cbc': (0,'Hemoglobin is 9.8 and MCV is 72. The cells are small. What evidence would tell you about iron stores?'),
        'ferritin': (0,'Ferritin is 7. Low stores help explain the blood count. What part of the history could explain the low stores?'),
        'tsh': (1,'TSH is 2.1. Does this explain the fatigue, or should you revisit the bleeding history?'),
    },
    'breathing-01': {
        'cbc': (1,'Hemoglobin is 14.2. Look for an explanation that fits symptoms during exercise.'),
        'spirometry': (2,'FEV₁ rose by 0.55 L. Compare that change with what the patient described during practice.'),
        'tsh': (1,'TSH is 2.0. Which measurement would show whether airflow changes?'),
    },
    'sleep-01': {
        'glucose': (0,'Glucose is 168 and HbA1c is 8.1%. One is a single reading and the other reflects a longer period. What remains uncertain?'),
        'urinalysis': (0,'Glucose is present, but ketones and the listed infection markers are negative. How does that fit the thirst and urine volume?'),
        'tsh': (1,'TSH is 2.0. Which finding would connect thirst with frequent urination?'),
    },
    'energy-02': {
        'cbc': (1,'Hemoglobin is 14.2. Which other explanation fits both fatigue and feeling cold?'),
        'ferritin': (1,'Ferritin is 85, within the supplied range. What else could connect the symptoms?'),
        'thyroid': (2,'TSH is above its range while free T4 is below its range. Explain both directions in your assessment.'),
    },
}

def compare(case_id, item, prediction):
    if prediction is None:
        return {}
    reading = READINGS.get(case_id, {}).get(item)
    if not reading or prediction not in OPTIONS[item] + ['Not sure yet']:
        raise HTTPException(422, 'Choose a prediction for this test.')
    index, explanation = reading
    observed = OPTIONS[item][index]
    return {'forecast': {'expected': prediction, 'observed': observed, 'explanation': explanation}}
