/* Physiology Practical Revision - Part 2 · data */
const SECTIONS = [
 {
  "id": "exams",
  "name": "Previous exams",
  "ar": "امتحانات سابقة",
  "desc": "Only the slides that came in previous sheet exams",
  "color": "purple",
  "questions": [
   {
    "q": "The first interval is called ________",
    "a": "P-R interval",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Q-T interval",
     "S-T segment",
     "QRS complex"
    ],
    "from": "ECG",
    "tar": "الفترة الأولى اسمها ________"
   },
   {
    "q": "The P-R interval is the period from ________",
    "a": "The beginning of the P wave",
    "img": "img/ecg_pr.jpg",
    "d": [
     "The end of the P wave",
     "The beginning of the T wave",
     "The end of the QRS complex"
    ],
    "from": "ECG",
    "tar": "فترة الـ P-R هي المدة من ________"
   },
   {
    "q": "The P-R interval ends at ________",
    "a": "The beginning of the Q wave, or the R wave if the Q wave is absent",
    "img": "img/ecg_pr.jpg",
    "d": [
     "The end of the T wave",
     "The beginning of the T wave",
     "The end of the P wave"
    ],
    "from": "ECG",
    "tar": "فترة الـ P-R بتنتهي عند ________"
   },
   {
    "q": "The P-R interval represents ________",
    "a": "Conduction time in the AV node",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Conduction time in the bundle of His",
     "Ventricular excitation and recovery",
     "Complete depolarization of the ventricle"
    ],
    "from": "ECG",
    "tar": "فترة الـ P-R بتعبّر عن ________"
   },
   {
    "q": "The duration of the P-R interval is ________",
    "a": "0.1 - 0.2 second",
    "img": "img/ecg_pr.jpg",
    "d": [
     "0.2 - 0.3 second",
     "0.04 - 0.12 second",
     "0.3 - 0.4 second"
    ],
    "from": "ECG",
    "tar": "مدة فترة الـ P-R هي ________"
   },
   {
    "q": "The P-R interval is prolonged in ________",
    "a": "Delayed conductivity in the AV bundle, as in AV block (first degree AV block)",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Myocardial injury",
     "Ventricular hypertrophy",
     "Pericardial effusion"
    ],
    "from": "ECG",
    "tar": "فترة الـ P-R بتطول في ________"
   },
   {
    "q": "The second interval is called ________",
    "a": "Q-T interval",
    "img": "img/ecg_qt.jpg",
    "d": [
     "P-R interval",
     "S-T segment",
     "QRS complex"
    ],
    "from": "ECG",
    "tar": "الفترة التانية اسمها ________"
   },
   {
    "q": "The Q-T interval is the period from ________",
    "a": "The beginning of the Q wave (or the R wave, if the Q wave is absent)",
    "img": "img/ecg_qt.jpg",
    "d": [
     "The end of the P wave",
     "The beginning of the P wave",
     "The end of the QRS complex"
    ],
    "from": "ECG",
    "tar": "فترة الـ Q-T هي المدة من ________"
   },
   {
    "q": "The Q-T interval ends at ________",
    "a": "The end of the T wave",
    "img": "img/ecg_qt.jpg",
    "d": [
     "The beginning of the T wave",
     "The end of the S wave",
     "The end of the P wave"
    ],
    "from": "ECG",
    "tar": "فترة الـ Q-T بتنتهي عند ________"
   },
   {
    "q": "The Q-T interval represents ________",
    "a": "Ventricular excitation and recovery",
    "img": "img/ecg_qt.jpg",
    "d": [
     "Ventricular depolarization only",
     "Atrial depolarization",
     "Conduction time in the AV node"
    ],
    "from": "ECG",
    "tar": "فترة الـ Q-T بتعبّر عن ________"
   },
   {
    "q": "The third segment is called ________",
    "a": "S-T segment",
    "img": "img/ecg_st.jpg",
    "d": [
     "P-R interval",
     "Q-T interval",
     "QRS complex"
    ],
    "from": "ECG",
    "tar": "الجزء التالت اسمه ________"
   },
   {
    "q": "The S-T segment is a ________ line",
    "a": "Isoelectric",
    "img": "img/ecg_st.jpg",
    "d": [
     "Isometric",
     "Isotonic",
     "Biphasic"
    ],
    "from": "ECG",
    "tar": "الـ S-T segment عبارة عن خط ________"
   },
   {
    "q": "The S-T segment starts at ________",
    "a": "The end of the S wave",
    "img": "img/ecg_st.jpg",
    "d": [
     "The beginning of the S wave",
     "The end of the T wave",
     "The beginning of the Q wave"
    ],
    "from": "ECG",
    "tar": "الـ S-T segment بيبدأ عند ________"
   },
   {
    "q": "The S-T segment ends at ________",
    "a": "The beginning of the T wave",
    "img": "img/ecg_st.jpg",
    "d": [
     "The end of the T wave",
     "The beginning of the P wave",
     "The end of the P-R interval"
    ],
    "from": "ECG",
    "tar": "الـ S-T segment بينتهي عند ________"
   },
   {
    "q": "The S-T segment represents ________",
    "a": "Complete depolarization of the ventricle",
    "img": "img/ecg_st.jpg",
    "d": [
     "Complete repolarization of the ventricle",
     "Depolarization of the atria",
     "Conduction through the AV node"
    ],
    "from": "ECG",
    "tar": "الـ S-T segment بيعبّر عن ________"
   },
   {
    "q": "The S-T segment is raised or depressed in ________",
    "a": "Myocardial injury",
    "img": "img/ecg_st.jpg",
    "d": [
     "Pericardial effusion",
     "Heart block",
     "Valvular stenosis"
    ],
    "from": "ECG",
    "tar": "الـ S-T segment بيرتفع أو بينخفض في ________"
   },
   {
    "q": "The figure shows ________",
    "a": "Measurement of pulse rate",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Measurement of arterial blood pressure",
     "Measurement of body temperature",
     "Measurement of the respiratory rate"
    ],
    "from": "Pulse rate",
    "tar": "الشكل اللي فوق بيوضح ________"
   },
   {
    "q": "Pulse rate is defined as ________",
    "a": "The number of heart beats in one minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "The number of heart beats in 30 seconds",
     "The volume of blood ejected per beat",
     "The number of respiratory cycles in one minute"
    ],
    "from": "Pulse rate",
    "tar": "معدل النبض بيتعرّف إنه ________"
   },
   {
    "q": "The normal range of pulse rate in adults is ________",
    "a": "60 - 90 beats/minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "40 - 60 beats/minute",
     "70 - 100 beats/minute",
     "100 - 120 beats/minute"
    ],
    "from": "Pulse rate",
    "tar": "المعدل الطبيعي للنبض في الكبار ________"
   },
   {
    "q": "The normal range of pulse rate in the newborn is ________",
    "a": "100 - 180 beats/minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "60 - 90 beats/minute",
     "80 - 120 beats/minute",
     "120 - 200 beats/minute"
    ],
    "from": "Pulse rate",
    "tar": "المعدل الطبيعي للنبض في المولود ________"
   },
   {
    "q": "Abnormal heart rhythm is called ________",
    "a": "Arrhythmia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Tachycardia",
     "Bradycardia",
     "Dyspnea"
    ],
    "from": "Pulse rate",
    "tar": "عدم انتظام ضربات القلب اسمه ________"
   },
   {
    "q": "If the heart rate is above 100 beats/min it is called ________",
    "a": "Tachycardia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Bradycardia",
     "Arrhythmia",
     "Hypertension"
    ],
    "from": "Pulse rate",
    "tar": "لو معدل القلب أعلى من 100 ضربة/دقيقة اسمه ________"
   },
   {
    "q": "Tachycardia is caused by ________",
    "a": [
     "Sympathetic stimulation",
     "Fever",
     "Hyperthyroidism",
     "Anemia"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Vagal stimulation",
     "Hypothyroidism",
     "Hypothermia",
     "Increased intracranial pressure",
     "Carotid sinus massage"
    ],
    "topic": "a cause of tachycardia",
    "from": "Pulse rate",
    "tar": "التاكيكارديا بتحصل بسبب ________"
   },
   {
    "q": "A heart rate below 60 beats/min is called ________",
    "a": "Bradycardia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Tachycardia",
     "Arrhythmia",
     "Hypotension"
    ],
    "from": "Pulse rate",
    "tar": "معدل القلب أقل من 60 ضربة/دقيقة اسمه ________"
   },
   {
    "q": "Bradycardia could be caused by ________",
    "a": [
     "Vagal stimulation",
     "Hypothyroidism",
     "Hypothermia"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Sympathetic stimulation",
     "Fever",
     "Hyperthyroidism",
     "Anemia",
     "Exercise"
    ],
    "topic": "a cause of bradycardia",
    "from": "Pulse rate",
    "tar": "البراديكارديا ممكن تحصل بسبب ________"
   },
   {
    "q": "The pulse rate may be affected by the following factors: ________",
    "a": [
     "Age: pulse rate is higher in the newborn",
     "Sex: male's pulse rate is slightly lower",
     "Having cardiovascular disease, or diabetes",
     "Exercise: increases pulse rate",
     "Fever: increases pulse rate",
     "Being a smoker",
     "Body position",
     "Emotions",
     "Body size",
     "Medication"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Elasticity of the lungs",
     "Resistance of respiratory passages to air flow",
     "Protein intake",
     "Glomerular filtration rate",
     "Residual volume"
    ],
    "topic": "a factor that affects the pulse rate",
    "from": "Pulse rate",
    "tar": "معدل النبض بيتأثر بالعوامل دي: ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Radial artery in the wrist",
    "img": "img/pulse_radial.jpg",
    "d": [
     "Brachial artery",
     "Ulnar artery",
     "Femoral artery"
    ],
    "from": "Pulse rate",
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The name of the apparatus is ________",
    "a": "Mercury sphygmomanometer",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Aneroid sphygmomanometer",
     "Spirometer",
     "Thermometer"
    ],
    "from": "Arterial blood pressure",
    "tar": "اسم الجهاز ________"
   },
   {
    "q": "The name of the second apparatus is ________",
    "a": "Stethoscope",
    "img": "img/bp_stethoscope.jpg",
    "d": [
     "Sphygmomanometer",
     "Spirometer",
     "Thermometer"
    ],
    "from": "Arterial blood pressure",
    "tar": "اسم الجهاز التاني ________"
   },
   {
    "q": "The apparatus is used to measure ________",
    "a": "Arterial blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Venous blood pressure",
     "Intraocular pressure",
     "Pulse rate"
    ],
    "from": "Arterial blood pressure",
    "tar": "الجهاز بيستخدم في قياس ________"
   },
   {
    "q": "Arterial blood pressure is measured in two values: ________",
    "a": "Systolic blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Diastolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "from": "Arterial blood pressure",
    "tar": "ضغط الدم الشرياني بيتقاس بقيمتين: ________"
   },
   {
    "q": "The second value of arterial blood pressure is ________",
    "a": "Diastolic blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Systolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "from": "Arterial blood pressure",
    "tar": "القيمة التانية لضغط الدم الشرياني هي ________"
   },
   {
    "q": "The indication of this test is ________",
    "a": "To diagnose hypertension",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "To diagnose hypotension",
     "To diagnose arrhythmia",
     "To diagnose anemia"
    ],
    "from": "Arterial blood pressure",
    "tar": "دواعي استخدام الاختبار ده ________"
   },
   {
    "q": "The other indication of this test is ________",
    "a": "To diagnose hypotension",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "To diagnose hypertension",
     "To measure the heart rate",
     "To assess renal function"
    ],
    "from": "Arterial blood pressure",
    "tar": "داعي تاني للاختبار ________"
   },
   {
    "q": "Normal arterial blood pressure reading in an adult is ________",
    "a": "120/80 mm Hg",
    "d": [
     "100/60 mm Hg",
     "140/90 mm Hg",
     "160/100 mm Hg"
    ],
    "from": "Arterial blood pressure",
    "tar": "قراءة ضغط الدم الطبيعية في الكبار ________"
   },
   {
    "q": "A reading above 140/90 mm Hg is called ________",
    "a": "Hypertension",
    "d": [
     "Hypotension",
     "Normal blood pressure",
     "Hypertensive crisis"
    ],
    "from": "Arterial blood pressure",
    "tar": "قراءة أعلى من 140/90 مم زئبق بتسمى ________"
   },
   {
    "q": "The sites of blood pressure measurement include ________",
    "a": [
     "Radial artery",
     "Brachial artery",
     "Popliteal artery",
     "Posterior tibial artery",
     "Dorsalis pedis artery"
    ],
    "d": [
     "Carotid artery",
     "Temporal artery",
     "Femoral vein",
     "Apex of the heart",
     "Pedal vein"
    ],
    "topic": "a site of blood pressure measurement",
    "from": "Arterial blood pressure",
    "tar": "أماكن قياس ضغط الدم منها ________"
   },
   {
    "q": "The precautions that should be taken before measurement: ________",
    "a": [
     "Don't eat or drink before measurement",
     "Avoid smoking before measurement",
     "Rest in a comfortable chair",
     "Avoid talking",
     "Empty your bladder",
     "Rest both feet flat on the ground",
     "Rest your arm with the cuff on a table",
     "Make sure the blood pressure cuff is snug",
     "The cuff should be against your bare skin"
    ],
    "d": [
     "Exercise for 10 minutes before measurement",
     "Measure immediately after smoking",
     "Cross your legs during measurement",
     "Let the arm hang down",
     "Talk during the measurement"
    ],
    "topic": "a precaution taken before measuring blood pressure",
    "from": "Arterial blood pressure",
    "tar": "الاحتياطات اللي لازم تتاخد قبل القياس: ________"
   },
   {
    "q": "Normal urine volume is ________",
    "a": "1 - 2 liters/24 hours",
    "d": [
     "0.5 - 1 liter/24 hours",
     "2 - 3 liters/24 hours",
     "3 - 4 liters/24 hours"
    ],
    "from": "Renal function tests",
    "tar": "حجم البول الطبيعي ________"
   },
   {
    "q": "A urine volume below 400 ml/day is called ________",
    "a": "Oliguria",
    "d": [
     "Polyuria",
     "Anuria",
     "Nocturia"
    ],
    "from": "Renal function tests",
    "tar": "حجم بول أقل من 400 مل/يوم اسمه ________"
   },
   {
    "q": "A urine volume above 2.5 liters/day is called ________",
    "a": "Polyuria",
    "d": [
     "Oliguria",
     "Anuria",
     "Dysuria"
    ],
    "from": "Renal function tests",
    "tar": "حجم بول أكتر من 2.5 لتر/يوم اسمه ________"
   },
   {
    "q": "Normal pH of urine is ________",
    "a": "4.6 - 8 (average 6)",
    "d": [
     "1 - 3",
     "7.35 - 7.45",
     "8 - 10"
    ],
    "from": "Renal function tests",
    "tar": "الـ pH الطبيعي للبول ________"
   },
   {
    "q": "In normal urine, the red blood cell amount is ________",
    "a": "0 - 5 per high power field",
    "d": [
     "0 - 2 per high power field",
     "5 - 10 per high power field",
     "10 - 20 per high power field"
    ],
    "from": "Renal function tests",
    "tar": "عدد كريات الدم الحمرا في البول الطبيعي ________"
   },
   {
    "q": "The abnormal contents in urine are ________",
    "a": [
     "Albuminuria",
     "Glucosuria",
     "Hematuria",
     "Pyuria",
     "Ketonuria"
    ],
    "note": "The sheet says \"two abnormal contents\" but lists five. Write five.",
    "d": [
     "Urea",
     "Creatinine",
     "Sodium ions",
     "Water",
     "Epithelial cells"
    ],
    "topic": "an abnormal content of urine",
    "from": "Renal function tests",
    "tar": "المحتويات غير الطبيعية في البول هي ________"
   },
   {
    "q": "Renal blood flow is measured by determination of ________",
    "a": "PAHA clearance",
    "d": [
     "Inulin clearance",
     "Creatinine clearance",
     "Urea clearance"
    ],
    "from": "Renal function tests",
    "tar": "الـ renal blood flow بيتقاس بتحديد ________"
   },
   {
    "q": "Glomerular filtration rate is measured by determination of ________",
    "a": "Inulin & creatinine clearance",
    "d": [
     "PAHA clearance",
     "Urea clearance",
     "Glucose clearance"
    ],
    "from": "Renal function tests",
    "tar": "الـ glomerular filtration rate بيتقاس بتحديد ________"
   },
   {
    "q": "Glomerular filtration rate is defined as ________",
    "a": "The volume of fluid filtered from the renal glomerular capillaries into the Bowman's capsule per unit time",
    "d": [
     "The volume of fluid reabsorbed from the renal tubules per unit time",
     "The volume of blood flowing through the kidney per unit time",
     "The volume of urine excreted per unit time"
    ],
    "from": "Renal function tests",
    "tar": "الـ glomerular filtration rate بيتعرّف إنه ________"
   },
   {
    "q": "The normal value of glomerular filtration rate is ________",
    "a": "125 ml/min or 180 L/day",
    "d": [
     "75 ml/min or 108 L/day",
     "180 ml/min or 260 L/day",
     "250 ml/min or 360 L/day"
    ],
    "from": "Renal function tests",
    "tar": "القيمة الطبيعية للـ glomerular filtration rate ________"
   },
   {
    "q": "Normal blood urea is ________",
    "a": "20 - 40 mg/dl",
    "d": [
     "5 - 15 mg/dl",
     "40 - 60 mg/dl",
     "60 - 100 mg/dl"
    ],
    "from": "Renal function tests",
    "tar": "اليوريا الطبيعية في الدم ________"
   },
   {
    "q": "Blood urea is a poor kidney function test as ________",
    "a": "It varies with protein intake",
    "d": [
     "It is not filtered by the glomerulus",
     "It is secreted by the renal tubules",
     "It is affected by muscle mass"
    ],
    "from": "Renal function tests",
    "tar": "اليوريا في الدم اختبار ضعيف لوظائف الكلى لأنه ________"
   },
   {
    "q": "A raised creatinine level indicates ________",
    "a": "Poor renal function",
    "d": [
     "Good renal function",
     "Renal stones",
     "Urinary tract infection"
    ],
    "from": "Renal function tests",
    "tar": "ارتفاع الكرياتينين بيدل على ________"
   },
   {
    "q": "Renal failure is defined as ________",
    "a": "Progressive loss of renal function",
    "d": [
     "Sudden cessation of urine flow for 24 hours",
     "Inflammation of the glomeruli",
     "Progressive loss of liver function"
    ],
    "from": "Renal function tests",
    "tar": "الفشل الكلوي بيتعرّف إنه ________"
   },
   {
    "q": "Renal failure is characterized by ________",
    "a": "Oliguria",
    "d": [
     "Polyuria",
     "Hematuria",
     "Glycosuria"
    ],
    "from": "Renal function tests",
    "tar": "الفشل الكلوي بيتميز بـ ________"
   },
   {
    "q": "The other characteristic of renal failure is ________",
    "a": "Fluid and electrolyte imbalance",
    "d": [
     "Proteinuria and hematuria",
     "Hyperglycemia and ketonuria",
     "Hypertension and bradycardia"
    ],
    "from": "Renal function tests",
    "tar": "صفة تانية للفشل الكلوي ________"
   },
   {
    "q": "Presence of red blood cells (more than 10/HPF) in urine is called ________",
    "a": "Hematuria",
    "img": "img/renal_cells.jpg",
    "d": [
     "Pyuria",
     "Ketonuria",
     "Albuminuria"
    ],
    "from": "Renal function tests",
    "tar": "وجود كريات دم حمرا (أكتر من 10/HPF) في البول اسمه ________"
   },
   {
    "q": "Hematuria indicates ________",
    "a": "Kidney disease, stones, tumors",
    "img": "img/renal_cells.jpg",
    "d": [
     "Urinary tract infection",
     "Diabetes mellitus",
     "Renal glycosuria"
    ],
    "from": "Renal function tests",
    "tar": "الدم في البول (hematuria) بيدل على ________"
   },
   {
    "q": "Presence of white blood cells (more than 10/HPF) in urine is called ________",
    "a": "Pyuria",
    "img": "img/renal_cells.jpg",
    "d": [
     "Hematuria",
     "Glucosuria",
     "Ketonuria"
    ],
    "from": "Renal function tests",
    "tar": "وجود كريات دم بيضا (أكتر من 10/HPF) في البول اسمه ________"
   },
   {
    "q": "Pyuria indicates ________",
    "a": "Urinary tract infection",
    "img": "img/renal_cells.jpg",
    "d": [
     "Kidney stones",
     "Diabetes mellitus",
     "Renal failure"
    ],
    "from": "Renal function tests",
    "tar": "الصديد في البول (pyuria) بيدل على ________"
   },
   {
    "q": "The figure shows ________",
    "a": "Mercury thermometer",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Digital thermometer",
     "Tympanic thermometer",
     "Temporal artery thermometer"
    ],
    "from": "Body temperature",
    "tar": "الشكل اللي فوق بيوضح ________"
   },
   {
    "q": "The thermometer is used to ________",
    "a": "Measure body temperature",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Measure arterial blood pressure",
     "Measure pulse rate",
     "Measure respiratory rate"
    ],
    "from": "Body temperature",
    "tar": "الترمومتر بيستخدم في ________"
   },
   {
    "q": "The sites for measurement are ________",
    "a": "Oral, rectal and axillary",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Oral, tympanic and axillary",
     "Rectal, tympanic and temporal",
     "Oral, rectal and tympanic"
    ],
    "from": "Body temperature",
    "tar": "أماكن القياس هي ________"
   },
   {
    "q": "The normal value ranges from ________",
    "a": "36.5 to 37.2 °C",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "35 - 36 °C",
     "37.5 - 38.5 °C",
     "38 - 39 °C"
    ],
    "from": "Body temperature",
    "tar": "القيمة الطبيعية بتتراوح من ________"
   },
   {
    "q": "Other types of thermometers include ________",
    "a": [
     "Temporal artery thermometer",
     "Chemical thermometer",
     "Digital thermometer",
     "Tympanic thermometer"
    ],
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Sphygmomanometer",
     "Spirometer",
     "Stethoscope",
     "Electrocardiograph"
    ],
    "topic": "a type of thermometer",
    "from": "Body temperature",
    "tar": "أنواع تانية من الترمومترات منها ________"
   },
   {
    "q": "Causes of a false low oral reading: ________",
    "a": [
     "Incomplete closure of the mouth",
     "Breathing through the mouth",
     "Eating cold substances just before measurement"
    ],
    "img": "img/temp_oral.jpg",
    "d": [
     "Eating warm things just before measurement",
     "Incomplete shaking of the thermometer",
     "Oxygen administration",
     "Recent rectal surgery",
     "Diarrhea"
    ],
    "topic": "a cause of a false low oral reading",
    "from": "Body temperature",
    "tar": "أسباب القراءة الفموية المنخفضة الغلط: ________"
   },
   {
    "q": "Causes of a false high oral reading: ________",
    "a": [
     "Eating warm things just before measurement",
     "Incomplete shaking of the thermometer"
    ],
    "img": "img/temp_oral.jpg",
    "d": [
     "Eating cold substances just before measurement",
     "Breathing through the mouth",
     "Incomplete closure of the mouth",
     "Axilla is moist",
     "Colostomy"
    ],
    "topic": "a cause of a false high oral reading",
    "from": "Body temperature",
    "tar": "أسباب القراءة الفموية المرتفعة الغلط: ________"
   },
   {
    "q": "When you don't take oral temperature: ________",
    "a": [
     "Unconscious person",
     "Surgery or injury of the mouth",
     "Restless, confused, or disoriented",
     "Face paralyzed on one side",
     "Nausea or vomiting",
     "Mouth breather",
     "Oxygen administration"
    ],
    "img": "img/temp_oral.jpg",
    "note": "The answer boxes are mixed up in the sheet; this is the correct grouping.",
    "d": [
     "Immediately after the patient bathes",
     "Axilla is moist",
     "Recent rectal surgery",
     "Colostomy",
     "Diarrhea or constipation"
    ],
    "topic": "a condition in which you don't take the oral temperature",
    "from": "Body temperature",
    "tar": "إمتى متاخدش درجة الحرارة من الفم: ________"
   }
  ]
 },
 {
  "id": "ecg",
  "name": "ECG",
  "ar": "رسم القلب",
  "desc": "Waves, intervals, segments & the 12 leads",
  "color": "green",
  "questions": [
   {
    "q": "The above diagram represents ________",
    "a": "Electrocardiogram (ECG)",
    "img": "img/ecg_intro.jpg",
    "d": [
     "Electrocardiograph",
     "Spirogram",
     "Sphygmomanometer"
    ],
    "tar": "الرسم اللي فوق بيمثّل ________"
   },
   {
    "q": "An electrocardiogram is defined as ________",
    "a": "A record of the electrical potentials generated by the heart during the cardiac cycle",
    "img": "img/ecg_intro.jpg",
    "d": [
     "A record of the arterial blood pressure during the cardiac cycle",
     "A record of the volume of air inspired and expired",
     "A record of the electrical activity of the skeletal muscle"
    ],
    "tar": "الـ electrocardiogram بيتعرّف إنه ________"
   },
   {
    "q": "The name of the apparatus used to record the ECG is ________",
    "a": "Electrocardiograph",
    "img": "img/ecg_intro.jpg",
    "d": [
     "Electrocardiogram",
     "Spirometer",
     "Stethoscope"
    ],
    "tar": "اسم الجهاز اللي بيسجل الـ ECG ________"
   },
   {
    "q": "The waves that are directed upward are ________",
    "a": "P, R and T",
    "img": "img/ecg_intro.jpg",
    "d": [
     "P, Q and R",
     "Q, R and S",
     "Q, S and T"
    ],
    "tar": "الموجات اللي بتتجه لفوق هي ________"
   },
   {
    "q": "The waves that are directed downward are ________",
    "a": "Q and S",
    "img": "img/ecg_intro.jpg",
    "d": [
     "P and T",
     "P, Q and S",
     "R and T"
    ],
    "tar": "الموجات اللي بتتجه لتحت هي ________"
   },
   {
    "q": "The indications of the ECG include ________",
    "a": [
     "Determination of heart rate",
     "Diagnosis of arrhythmia",
     "Diagnosis of myocardial ischemia",
     "Diagnosis of electrolyte imbalance",
     "Diagnosis of drug toxicity",
     "Make sure you're fit for an upcoming surgery"
    ],
    "img": "img/ecg_machine.jpg",
    "d": [
     "To diagnose hypotension",
     "Index of physical fitness",
     "Measure body temperature",
     "To assess the residual volume",
     "To diagnose urinary tract infection"
    ],
    "topic": "an indication of the ECG",
    "tar": "دواعي عمل الـ ECG منها ________"
   },
   {
    "q": "The blue arrow points to ________",
    "a": "P wave",
    "img": "img/ecg_arrows.jpg",
    "d": [
     "T wave",
     "QRS complex",
     "S-T segment"
    ],
    "tar": "السهم الأزرق بيشاور على ________"
   },
   {
    "q": "The P wave is caused by ________",
    "a": "Atrial depolarization",
    "img": "img/ecg_arrows.jpg",
    "d": [
     "Ventricular depolarization",
     "Ventricular repolarization",
     "Atrial repolarization"
    ],
    "tar": "موجة P بتحصل بسبب ________"
   },
   {
    "q": "The P wave is a guide to ________",
    "a": "The functional activity of the atrial muscle",
    "img": "img/ecg_arrows.jpg",
    "d": [
     "The functional activity of the ventricular muscle",
     "Conduction time in the AV node",
     "The duration of ventricular systole"
    ],
    "tar": "موجة P بتدل على ________"
   },
   {
    "q": "The green arrow points to ________",
    "a": "T wave",
    "img": "img/ecg_arrows.jpg",
    "d": [
     "P wave",
     "QRS complex",
     "P-R interval"
    ],
    "tar": "السهم الأخضر بيشاور على ________"
   },
   {
    "q": "The T wave is caused by ________",
    "a": "Ventricular repolarization",
    "img": "img/ecg_arrows.jpg",
    "d": [
     "Ventricular depolarization",
     "Atrial depolarization",
     "Atrial repolarization"
    ],
    "tar": "موجة T بتحصل بسبب ________"
   },
   {
    "q": "The red line represents ________",
    "a": "QRS complex",
    "img": "img/ecg_qrs.jpg",
    "d": [
     "P wave",
     "T wave",
     "S-T segment"
    ],
    "tar": "الخط الأحمر بيمثّل ________"
   },
   {
    "q": "The QRS complex is caused by ________",
    "a": "Ventricular depolarization",
    "img": "img/ecg_qrs.jpg",
    "d": [
     "Ventricular repolarization",
     "Atrial depolarization",
     "Conduction through the AV node"
    ],
    "tar": "الـ QRS complex بتحصل بسبب ________"
   },
   {
    "q": "The Q wave is caused by ________",
    "a": "Depolarization of the interventricular septum",
    "img": "img/ecg_qrs.jpg",
    "d": [
     "Depolarization of the apex and lateral wall",
     "Depolarization of the base of the left ventricle",
     "Repolarization of the interventricular septum"
    ],
    "tar": "موجة Q بتحصل بسبب ________"
   },
   {
    "q": "The R wave is caused by ________",
    "a": "Depolarization of the apex, lateral wall and most of the ventricular base",
    "img": "img/ecg_qrs.jpg",
    "d": [
     "Depolarization of the interventricular septum",
     "Depolarization of the remaining base of the left ventricle",
     "Repolarization of the ventricular apex"
    ],
    "tar": "موجة R بتحصل بسبب ________"
   },
   {
    "q": "The S wave is caused by ________",
    "a": "Depolarization of the remaining part of the base of the left ventricle",
    "img": "img/ecg_qrs.jpg",
    "d": [
     "Depolarization of the interventricular septum",
     "Depolarization of the apex and lateral wall",
     "Repolarization of the ventricular base"
    ],
    "tar": "موجة S بتحصل بسبب ________"
   },
   {
    "q": "The first interval is called ________",
    "a": "P-R interval",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Q-T interval",
     "S-T segment",
     "QRS complex"
    ],
    "tar": "الفترة الأولى اسمها ________"
   },
   {
    "q": "The P-R interval is the period from ________",
    "a": "The beginning of the P wave",
    "img": "img/ecg_pr.jpg",
    "d": [
     "The end of the P wave",
     "The beginning of the T wave",
     "The end of the QRS complex"
    ],
    "tar": "فترة الـ P-R هي المدة من ________"
   },
   {
    "q": "The P-R interval ends at ________",
    "a": "The beginning of the Q wave, or the R wave if the Q wave is absent",
    "img": "img/ecg_pr.jpg",
    "d": [
     "The end of the T wave",
     "The beginning of the T wave",
     "The end of the P wave"
    ],
    "tar": "فترة الـ P-R بتنتهي عند ________"
   },
   {
    "q": "The P-R interval represents ________",
    "a": "Conduction time in the AV node",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Conduction time in the bundle of His",
     "Ventricular excitation and recovery",
     "Complete depolarization of the ventricle"
    ],
    "tar": "فترة الـ P-R بتعبّر عن ________"
   },
   {
    "q": "The duration of the P-R interval is ________",
    "a": "0.1 - 0.2 second",
    "img": "img/ecg_pr.jpg",
    "d": [
     "0.2 - 0.3 second",
     "0.04 - 0.12 second",
     "0.3 - 0.4 second"
    ],
    "tar": "مدة فترة الـ P-R هي ________"
   },
   {
    "q": "The P-R interval is prolonged in ________",
    "a": "Delayed conductivity in the AV bundle, as in AV block (first degree AV block)",
    "img": "img/ecg_pr.jpg",
    "d": [
     "Myocardial injury",
     "Ventricular hypertrophy",
     "Pericardial effusion"
    ],
    "tar": "فترة الـ P-R بتطول في ________"
   },
   {
    "q": "The second interval is called ________",
    "a": "Q-T interval",
    "img": "img/ecg_qt.jpg",
    "d": [
     "P-R interval",
     "S-T segment",
     "QRS complex"
    ],
    "tar": "الفترة التانية اسمها ________"
   },
   {
    "q": "The Q-T interval is the period from ________",
    "a": "The beginning of the Q wave (or the R wave, if the Q wave is absent)",
    "img": "img/ecg_qt.jpg",
    "d": [
     "The end of the P wave",
     "The beginning of the P wave",
     "The end of the QRS complex"
    ],
    "tar": "فترة الـ Q-T هي المدة من ________"
   },
   {
    "q": "The Q-T interval ends at ________",
    "a": "The end of the T wave",
    "img": "img/ecg_qt.jpg",
    "d": [
     "The beginning of the T wave",
     "The end of the S wave",
     "The end of the P wave"
    ],
    "tar": "فترة الـ Q-T بتنتهي عند ________"
   },
   {
    "q": "The Q-T interval represents ________",
    "a": "Ventricular excitation and recovery",
    "img": "img/ecg_qt.jpg",
    "d": [
     "Ventricular depolarization only",
     "Atrial depolarization",
     "Conduction time in the AV node"
    ],
    "tar": "فترة الـ Q-T بتعبّر عن ________"
   },
   {
    "q": "The third segment is called ________",
    "a": "S-T segment",
    "img": "img/ecg_st.jpg",
    "d": [
     "P-R interval",
     "Q-T interval",
     "QRS complex"
    ],
    "tar": "الجزء التالت اسمه ________"
   },
   {
    "q": "The S-T segment is a ________ line",
    "a": "Isoelectric",
    "img": "img/ecg_st.jpg",
    "d": [
     "Isometric",
     "Isotonic",
     "Biphasic"
    ],
    "tar": "الـ S-T segment عبارة عن خط ________"
   },
   {
    "q": "The S-T segment starts at ________",
    "a": "The end of the S wave",
    "img": "img/ecg_st.jpg",
    "d": [
     "The beginning of the S wave",
     "The end of the T wave",
     "The beginning of the Q wave"
    ],
    "tar": "الـ S-T segment بيبدأ عند ________"
   },
   {
    "q": "The S-T segment ends at ________",
    "a": "The beginning of the T wave",
    "img": "img/ecg_st.jpg",
    "d": [
     "The end of the T wave",
     "The beginning of the P wave",
     "The end of the P-R interval"
    ],
    "tar": "الـ S-T segment بينتهي عند ________"
   },
   {
    "q": "The S-T segment represents ________",
    "a": "Complete depolarization of the ventricle",
    "img": "img/ecg_st.jpg",
    "d": [
     "Complete repolarization of the ventricle",
     "Depolarization of the atria",
     "Conduction through the AV node"
    ],
    "tar": "الـ S-T segment بيعبّر عن ________"
   },
   {
    "q": "The S-T segment is raised or depressed in ________",
    "a": "Myocardial injury",
    "img": "img/ecg_st.jpg",
    "d": [
     "Pericardial effusion",
     "Heart block",
     "Valvular stenosis"
    ],
    "tar": "الـ S-T segment بيرتفع أو بينخفض في ________"
   },
   {
    "q": "The picture shows ________",
    "a": "Bipolar electrocardiogram leads",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "Unipolar (augmented) limb leads",
     "Chest (precordial) leads",
     "The cardiac axis"
    ],
    "tar": "الصورة بتوضح ________"
   },
   {
    "q": "Lead I is from ________",
    "a": "The right arm",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The left arm",
     "The left leg",
     "The right leg"
    ],
    "tar": "الترسيلة I بتبدأ من ________"
   },
   {
    "q": "Lead I goes to ________",
    "a": "The left arm",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The right arm",
     "The left leg",
     "The right leg"
    ],
    "tar": "الترسيلة I بتروح إلى ________"
   },
   {
    "q": "Lead II is from ________",
    "a": "The right arm",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The left arm",
     "The left leg",
     "The right leg"
    ],
    "tar": "الترسيلة II بتبدأ من ________"
   },
   {
    "q": "Lead II goes to ________",
    "a": "The left leg",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The right arm",
     "The left arm",
     "The right leg"
    ],
    "tar": "الترسيلة II بتروح إلى ________"
   },
   {
    "q": "Lead III is from ________",
    "a": "The left arm",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The right arm",
     "The left leg",
     "The right leg"
    ],
    "tar": "الترسيلة III بتبدأ من ________"
   },
   {
    "q": "Lead III goes to ________",
    "a": "The left leg",
    "img": "img/ecg_bipolar.jpg",
    "d": [
     "The right arm",
     "The left arm",
     "The right leg"
    ],
    "tar": "الترسيلة III بتروح إلى ________"
   },
   {
    "q": "The picture shows ________",
    "a": "Unipolar (augmented) limb leads",
    "img": "img/ecg_augmented.jpg",
    "d": [
     "Bipolar electrocardiogram leads",
     "Chest (precordial) leads",
     "The cardiac cycle"
    ],
    "tar": "الصورة بتوضح ________"
   },
   {
    "q": "aVR is ________",
    "a": "Augmented voltage right",
    "img": "img/ecg_augmented.jpg",
    "d": [
     "Augmented voltage left",
     "Augmented voltage foot",
     "Augmented voltage apex"
    ],
    "tar": "aVR معناها ________"
   },
   {
    "q": "aVL is ________",
    "a": "Augmented voltage left",
    "img": "img/ecg_augmented.jpg",
    "d": [
     "Augmented voltage right",
     "Augmented voltage foot",
     "Augmented voltage apex"
    ],
    "tar": "aVL معناها ________"
   },
   {
    "q": "aVF is ________",
    "a": "Augmented voltage foot",
    "img": "img/ecg_augmented.jpg",
    "d": [
     "Augmented voltage right",
     "Augmented voltage left",
     "Augmented voltage apex"
    ],
    "tar": "aVF معناها ________"
   }
  ]
 },
 {
  "id": "pulse",
  "name": "Pulse rate",
  "ar": "النبض",
  "desc": "Definition, ranges, tachycardia & bradycardia, sites",
  "color": "blue",
  "questions": [
   {
    "q": "The figure shows ________",
    "a": "Measurement of pulse rate",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Measurement of arterial blood pressure",
     "Measurement of body temperature",
     "Measurement of the respiratory rate"
    ],
    "tar": "الشكل اللي فوق بيوضح ________"
   },
   {
    "q": "Pulse rate is defined as ________",
    "a": "The number of heart beats in one minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "The number of heart beats in 30 seconds",
     "The volume of blood ejected per beat",
     "The number of respiratory cycles in one minute"
    ],
    "tar": "معدل النبض بيتعرّف إنه ________"
   },
   {
    "q": "The normal range of pulse rate in adults is ________",
    "a": "60 - 90 beats/minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "40 - 60 beats/minute",
     "70 - 100 beats/minute",
     "100 - 120 beats/minute"
    ],
    "tar": "المعدل الطبيعي للنبض في الكبار ________"
   },
   {
    "q": "The normal range of pulse rate in the newborn is ________",
    "a": "100 - 180 beats/minute",
    "img": "img/pulse_photo.jpg",
    "d": [
     "60 - 90 beats/minute",
     "80 - 120 beats/minute",
     "120 - 200 beats/minute"
    ],
    "tar": "المعدل الطبيعي للنبض في المولود ________"
   },
   {
    "q": "Abnormal heart rhythm is called ________",
    "a": "Arrhythmia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Tachycardia",
     "Bradycardia",
     "Dyspnea"
    ],
    "tar": "عدم انتظام ضربات القلب اسمه ________"
   },
   {
    "q": "If the heart rate is above 100 beats/min it is called ________",
    "a": "Tachycardia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Bradycardia",
     "Arrhythmia",
     "Hypertension"
    ],
    "tar": "لو معدل القلب أعلى من 100 ضربة/دقيقة اسمه ________"
   },
   {
    "q": "Tachycardia is caused by ________",
    "a": [
     "Sympathetic stimulation",
     "Fever",
     "Hyperthyroidism",
     "Anemia"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Vagal stimulation",
     "Hypothyroidism",
     "Hypothermia",
     "Increased intracranial pressure",
     "Carotid sinus massage"
    ],
    "topic": "a cause of tachycardia",
    "tar": "التاكيكارديا بتحصل بسبب ________"
   },
   {
    "q": "A heart rate below 60 beats/min is called ________",
    "a": "Bradycardia",
    "img": "img/pulse_photo.jpg",
    "d": [
     "Tachycardia",
     "Arrhythmia",
     "Hypotension"
    ],
    "tar": "معدل القلب أقل من 60 ضربة/دقيقة اسمه ________"
   },
   {
    "q": "Bradycardia could be caused by ________",
    "a": [
     "Vagal stimulation",
     "Hypothyroidism",
     "Hypothermia"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Sympathetic stimulation",
     "Fever",
     "Hyperthyroidism",
     "Anemia",
     "Exercise"
    ],
    "topic": "a cause of bradycardia",
    "tar": "البراديكارديا ممكن تحصل بسبب ________"
   },
   {
    "q": "The pulse rate may be affected by the following factors: ________",
    "a": [
     "Age: pulse rate is higher in the newborn",
     "Sex: male's pulse rate is slightly lower",
     "Having cardiovascular disease, or diabetes",
     "Exercise: increases pulse rate",
     "Fever: increases pulse rate",
     "Being a smoker",
     "Body position",
     "Emotions",
     "Body size",
     "Medication"
    ],
    "img": "img/pulse_photo.jpg",
    "d": [
     "Elasticity of the lungs",
     "Resistance of respiratory passages to air flow",
     "Protein intake",
     "Glomerular filtration rate",
     "Residual volume"
    ],
    "topic": "a factor that affects the pulse rate",
    "tar": "معدل النبض بيتأثر بالعوامل دي: ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Carotid artery in the neck",
    "img": "img/pulse_carotid.jpg",
    "d": [
     "Temporal artery",
     "Facial artery",
     "Brachial artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Temporal artery",
    "img": "img/pulse_temporal.jpg",
    "d": [
     "Carotid artery",
     "Facial artery",
     "Occipital artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Brachial artery",
    "img": "img/pulse_brachial.jpg",
    "d": [
     "Radial artery",
     "Femoral artery",
     "Popliteal artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Radial artery in the wrist",
    "img": "img/pulse_radial.jpg",
    "d": [
     "Brachial artery",
     "Ulnar artery",
     "Femoral artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Femoral artery",
    "img": "img/pulse_femoral.jpg",
    "d": [
     "Popliteal artery",
     "Dorsalis pedis artery",
     "Radial artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Popliteal artery",
    "img": "img/pulse_popliteal.jpg",
    "d": [
     "Femoral artery",
     "Posterior tibial artery",
     "Brachial artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Pedal artery on foot",
    "img": "img/pulse_pedal.jpg",
    "d": [
     "Posterior tibial artery",
     "Popliteal artery",
     "Femoral artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "The site of pulse measurement shown in the figure is ________",
    "a": "Apex of the heart",
    "img": "img/pulse_apex.jpg",
    "d": [
     "Carotid artery",
     "Temporal artery",
     "Radial artery"
    ],
    "tar": "مكان قياس النبض اللي في الشكل هو ________"
   },
   {
    "q": "List all the sites of pulse measurement: ________",
    "a": [
     "Carotid artery in the neck",
     "Temporal artery",
     "Brachial artery",
     "Radial artery in the wrist",
     "Femoral artery",
     "Popliteal artery",
     "Pedal artery on foot",
     "Apex of the heart"
    ],
    "d": [
     "Posterior tibial artery",
     "Dorsalis pedis artery",
     "Facial artery",
     "Axillary artery",
     "Brachial vein"
    ],
    "topic": "a site of pulse measurement",
    "tar": "اذكر كل أماكن قياس النبض: ________"
   }
  ]
 },
 {
  "id": "bp",
  "name": "Arterial blood pressure",
  "ar": "ضغط الدم",
  "desc": "Apparatus, palpatory & auscultatory methods, values, sites",
  "color": "red",
  "questions": [
   {
    "q": "The name of the apparatus is ________",
    "a": "Mercury sphygmomanometer",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Aneroid sphygmomanometer",
     "Spirometer",
     "Thermometer"
    ],
    "tar": "اسم الجهاز ________"
   },
   {
    "q": "The name of the second apparatus is ________",
    "a": "Stethoscope",
    "img": "img/bp_stethoscope.jpg",
    "d": [
     "Sphygmomanometer",
     "Spirometer",
     "Thermometer"
    ],
    "tar": "اسم الجهاز التاني ________"
   },
   {
    "q": "The apparatus is used to measure ________",
    "a": "Arterial blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Venous blood pressure",
     "Intraocular pressure",
     "Pulse rate"
    ],
    "tar": "الجهاز بيستخدم في قياس ________"
   },
   {
    "q": "Arterial blood pressure is measured in two values: ________",
    "a": "Systolic blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Diastolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "tar": "ضغط الدم الشرياني بيتقاس بقيمتين: ________"
   },
   {
    "q": "The second value of arterial blood pressure is ________",
    "a": "Diastolic blood pressure",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "Systolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "tar": "القيمة التانية لضغط الدم الشرياني هي ________"
   },
   {
    "q": "The indication of this test is ________",
    "a": "To diagnose hypertension",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "To diagnose hypotension",
     "To diagnose arrhythmia",
     "To diagnose anemia"
    ],
    "tar": "دواعي استخدام الاختبار ده ________"
   },
   {
    "q": "The other indication of this test is ________",
    "a": "To diagnose hypotension",
    "img": "img/bp_apparatus.jpg",
    "d": [
     "To diagnose hypertension",
     "To measure the heart rate",
     "To assess renal function"
    ],
    "tar": "داعي تاني للاختبار ________"
   },
   {
    "q": "The name of the method shown in the figure is ________",
    "a": "Palpatory method",
    "img": "img/bp_palpatory.jpg",
    "d": [
     "Auscultatory method",
     "Oscillometric method",
     "Doppler method"
    ],
    "tar": "اسم الطريقة اللي في الشكل ________"
   },
   {
    "q": "Disadvantages of the palpatory method: ________",
    "a": [
     "It does NOT measure the diastolic arterial blood pressure",
     "It is not accurate"
    ],
    "img": "img/bp_palpatory.jpg",
    "d": [
     "It does not measure the systolic blood pressure",
     "It needs a stethoscope",
     "It cannot be used on the brachial artery",
     "It gives a false low reading of the systolic pressure"
    ],
    "topic": "a disadvantage of the palpatory method",
    "tar": "عيوب الطريقة الجسّية (palpatory): ________"
   },
   {
    "q": "The other method to measure blood pressure is called ________",
    "a": "Auscultatory method",
    "img": "img/bp_palpatory.jpg",
    "d": [
     "Palpatory method",
     "Oscillometric method",
     "Doppler method"
    ],
    "tar": "الطريقة التانية لقياس ضغط الدم اسمها ________"
   },
   {
    "q": "The name of the method shown in the figure is ________",
    "a": "Auscultatory method",
    "img": "img/bp_auscultatory.jpg",
    "d": [
     "Palpatory method",
     "Oscillometric method",
     "Doppler method"
    ],
    "tar": "اسم الطريقة اللي في الشكل ________"
   },
   {
    "q": "The artery used in the auscultatory method is ________",
    "a": "Brachial artery",
    "img": "img/bp_auscultatory.jpg",
    "d": [
     "Radial artery",
     "Popliteal artery",
     "Femoral artery"
    ],
    "tar": "الشريان المستخدم في الطريقة السمعية (auscultatory) هو ________"
   },
   {
    "q": "As the cuff is deflated, ________ sounds are heard",
    "a": "Korotkoff sounds",
    "img": "img/bp_auscultatory.jpg",
    "d": [
     "Kussmaul sounds",
     "Bruit sounds",
     "Murmur sounds"
    ],
    "tar": "مع تفريغ كفّة الضغط، بتتسمع أصوات ________"
   },
   {
    "q": "The first sound represents ________",
    "a": "Systolic blood pressure",
    "img": "img/bp_auscultatory.jpg",
    "d": [
     "Diastolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "tar": "الصوت الأول بيمثّل ________"
   },
   {
    "q": "The last sound represents ________",
    "a": "Diastolic blood pressure",
    "img": "img/bp_auscultatory.jpg",
    "d": [
     "Systolic blood pressure",
     "Mean arterial pressure",
     "Pulse pressure"
    ],
    "tar": "الصوت الأخير بيمثّل ________"
   },
   {
    "q": "Normal arterial blood pressure reading in an adult is ________",
    "a": "120/80 mm Hg",
    "d": [
     "100/60 mm Hg",
     "140/90 mm Hg",
     "160/100 mm Hg"
    ],
    "tar": "قراءة ضغط الدم الطبيعية في الكبار ________"
   },
   {
    "q": "A reading above 140/90 mm Hg is called ________",
    "a": "Hypertension",
    "d": [
     "Hypotension",
     "Normal blood pressure",
     "Hypertensive crisis"
    ],
    "tar": "قراءة أعلى من 140/90 مم زئبق بتسمى ________"
   },
   {
    "q": "The sites of blood pressure measurement include ________",
    "a": [
     "Radial artery",
     "Brachial artery",
     "Popliteal artery",
     "Posterior tibial artery",
     "Dorsalis pedis artery"
    ],
    "d": [
     "Carotid artery",
     "Temporal artery",
     "Femoral vein",
     "Apex of the heart",
     "Pedal vein"
    ],
    "topic": "a site of blood pressure measurement",
    "tar": "أماكن قياس ضغط الدم منها ________"
   },
   {
    "q": "The precautions that should be taken before measurement: ________",
    "a": [
     "Don't eat or drink before measurement",
     "Avoid smoking before measurement",
     "Rest in a comfortable chair",
     "Avoid talking",
     "Empty your bladder",
     "Rest both feet flat on the ground",
     "Rest your arm with the cuff on a table",
     "Make sure the blood pressure cuff is snug",
     "The cuff should be against your bare skin"
    ],
    "d": [
     "Exercise for 10 minutes before measurement",
     "Measure immediately after smoking",
     "Cross your legs during measurement",
     "Let the arm hang down",
     "Talk during the measurement"
    ],
    "topic": "a precaution taken before measuring blood pressure",
    "tar": "الاحتياطات اللي لازم تتاخد قبل القياس: ________"
   }
  ]
 },
 {
  "id": "pulmonary",
  "name": "Pulmonary function tests",
  "ar": "وظائف الرئة",
  "desc": "Spirogram: 4 volumes & 4 capacities with their values",
  "color": "green",
  "questions": [
   {
    "q": "The curve shown above is called ________",
    "a": "Spirogram",
    "img": "img/spi_vol1.jpg",
    "d": [
     "Spirometer",
     "Electrocardiogram",
     "Sphygmomanometer"
    ],
    "tar": "المنحنى اللي فوق اسمه ________"
   },
   {
    "q": "The name of the apparatus is ________",
    "a": "Spirometer",
    "img": "img/spi_vol1.jpg",
    "d": [
     "Spirogram",
     "Sphygmomanometer",
     "Stethoscope"
    ],
    "tar": "اسم الجهاز ________"
   },
   {
    "q": "Volume 1 is called ________",
    "a": "Tidal volume",
    "img": "img/spi_vol1.jpg",
    "d": [
     "Inspiratory reserve volume",
     "Expiratory reserve volume",
     "Residual volume"
    ],
    "tar": "الحجم رقم 1 اسمه ________"
   },
   {
    "q": "Tidal volume is defined as ________",
    "a": "The volume of air inspired or expired with each breath during rest",
    "img": "img/spi_vol1.jpg",
    "d": [
     "The maximal volume of air that can be inspired after normal inspiration",
     "The volume of air remaining in the lungs after maximal expiration",
     "The maximal volume that can be expired after a maximal inspiration"
    ],
    "tar": "الحجم المدّي (tidal volume) بيتعرّف إنه ________"
   },
   {
    "q": "The value of tidal volume is ________",
    "a": "500 ml",
    "img": "img/spi_vol1.jpg",
    "d": [
     "300 ml",
     "700 ml",
     "1200 ml"
    ],
    "tar": "قيمة الحجم المدّي ________"
   },
   {
    "q": "Volume 2 is called ________",
    "a": "Inspiratory reserve volume",
    "img": "img/spi_vol23.jpg",
    "d": [
     "Tidal volume",
     "Expiratory reserve volume",
     "Residual volume"
    ],
    "tar": "الحجم رقم 2 اسمه ________"
   },
   {
    "q": "Inspiratory reserve volume is defined as ________",
    "a": "The maximal volume of air that can be inspired after normal inspiration",
    "img": "img/spi_vol23.jpg",
    "d": [
     "The volume of air inspired or expired with each breath during rest",
     "The maximal volume of air that can be expired after normal expiration",
     "The volume of air remaining in the lung after normal expiration"
    ],
    "tar": "حجم الاحتياط الشهيقي بيتعرّف إنه ________"
   },
   {
    "q": "The value of inspiratory reserve volume is ________",
    "a": "3000 ml",
    "img": "img/spi_vol23.jpg",
    "d": [
     "1500 ml",
     "2200 ml",
     "3500 ml"
    ],
    "tar": "قيمة حجم الاحتياط الشهيقي ________"
   },
   {
    "q": "Volume 3 is called ________",
    "a": "Expiratory reserve volume",
    "img": "img/spi_vol23.jpg",
    "d": [
     "Tidal volume",
     "Inspiratory reserve volume",
     "Residual volume"
    ],
    "tar": "الحجم رقم 3 اسمه ________"
   },
   {
    "q": "Expiratory reserve volume is defined as ________",
    "a": "The maximal volume of air that can be expired after normal expiration",
    "img": "img/spi_vol23.jpg",
    "d": [
     "The maximal volume of air that can be inspired after normal inspiration",
     "The volume of air inspired or expired with each breath during rest",
     "The volume of air remaining after maximal expiration"
    ],
    "tar": "حجم الاحتياط الزفيري بيتعرّف إنه ________"
   },
   {
    "q": "The value of expiratory reserve volume is ________",
    "a": "1100 ml",
    "img": "img/spi_vol23.jpg",
    "d": [
     "500 ml",
     "1800 ml",
     "2500 ml"
    ],
    "tar": "قيمة حجم الاحتياط الزفيري ________"
   },
   {
    "q": "Volume 4 is called ________",
    "a": "Residual volume",
    "img": "img/spi_vol4.jpg",
    "d": [
     "Tidal volume",
     "Inspiratory reserve volume",
     "Vital capacity"
    ],
    "tar": "الحجم رقم 4 اسمه ________"
   },
   {
    "q": "Residual volume is defined as ________",
    "a": "The volume of air that remains in the lungs after maximal expiration",
    "img": "img/spi_vol4.jpg",
    "d": [
     "The volume of air remaining in the lung after normal expiration",
     "The maximal volume that can be expired after a maximal inspiration",
     "The volume of air inspired with each breath during rest"
    ],
    "tar": "الحجم المتبقي (residual volume) بيتعرّف إنه ________"
   },
   {
    "q": "The significance of residual volume: ________",
    "a": [
     "It maintains aeration of the blood between breaths",
     "It increases in bronchial asthma",
     "Medico-legal importance: babies born dead have no residual volume"
    ],
    "img": "img/spi_vol4.jpg",
    "d": [
     "It equals the vital capacity",
     "It decreases in bronchial asthma",
     "It is the volume expired after maximal expiration",
     "It is zero in healthy adults"
    ],
    "topic": "a significance of the residual volume",
    "tar": "أهمية الحجم المتبقي: ________"
   },
   {
    "q": "Capacity 5 is called ________",
    "a": "Inspiratory capacity",
    "img": "img/spi_cap56.jpg",
    "d": [
     "Functional residual capacity",
     "Vital capacity",
     "Total lung capacity"
    ],
    "tar": "السعة رقم 5 اسمها ________"
   },
   {
    "q": "Inspiratory capacity is defined as ________",
    "a": "The maximal volume of air that can be inspired after normal expiration",
    "img": "img/spi_cap56.jpg",
    "d": [
     "The maximal volume of air that can be expired after normal expiration",
     "The volume of air remaining in the lung after normal expiration",
     "The maximal volume that can be expired after a maximal inspiration"
    ],
    "tar": "السعة الشهيقية بيتعرّف إنها ________"
   },
   {
    "q": "Inspiratory capacity equals ________",
    "a": "Tidal volume + inspiratory reserve volume",
    "img": "img/spi_cap56.jpg",
    "d": [
     "Expiratory reserve volume + residual volume",
     "Tidal volume + expiratory reserve volume",
     "Inspiratory reserve volume + residual volume"
    ],
    "tar": "السعة الشهيقية بتساوي ________"
   },
   {
    "q": "The value of inspiratory capacity is ________",
    "a": "3500 ml",
    "img": "img/spi_cap56.jpg",
    "d": [
     "2500 ml",
     "4600 ml",
     "5800 ml"
    ],
    "tar": "قيمة السعة الشهيقية ________"
   },
   {
    "q": "Capacity 6 is called ________",
    "a": "Functional residual capacity",
    "img": "img/spi_cap56.jpg",
    "d": [
     "Inspiratory capacity",
     "Vital capacity",
     "Total lung capacity"
    ],
    "tar": "السعة رقم 6 اسمها ________"
   },
   {
    "q": "Functional residual capacity is defined as ________",
    "a": "The volume of air remaining in the lung after normal expiration",
    "img": "img/spi_cap56.jpg",
    "d": [
     "The maximal volume of air that can be inspired after normal expiration",
     "The volume of air that remains in the lungs after maximal expiration",
     "The volume of air present in the lung after a maximal inspiration"
    ],
    "tar": "السعة الوظيفية المتبقية بيتعرّف إنها ________"
   },
   {
    "q": "Functional residual capacity equals ________",
    "a": "Expiratory reserve volume + residual volume",
    "img": "img/spi_cap56.jpg",
    "d": [
     "Tidal volume + inspiratory reserve volume",
     "Tidal volume + expiratory reserve volume",
     "Inspiratory reserve volume + residual volume"
    ],
    "tar": "السعة الوظيفية المتبقية بتساوي ________"
   },
   {
    "q": "The value of functional residual capacity is ________",
    "a": "2300 ml",
    "img": "img/spi_cap56.jpg",
    "d": [
     "1100 ml",
     "3500 ml",
     "4600 ml"
    ],
    "tar": "قيمة السعة الوظيفية المتبقية ________"
   },
   {
    "q": "Capacity 7 is called ________",
    "a": "Vital capacity",
    "img": "img/spi_cap7.jpg",
    "d": [
     "Inspiratory capacity",
     "Functional residual capacity",
     "Total lung capacity"
    ],
    "tar": "السعة رقم 7 اسمها ________"
   },
   {
    "q": "Vital capacity is defined as ________",
    "a": "The maximal volume that can be expired by a maximal expiration after a maximal inspiration",
    "img": "img/spi_cap7.jpg",
    "d": [
     "The maximal volume of air that can be inspired after normal expiration",
     "The volume of air remaining in the lung after normal expiration",
     "The volume of air present in the lung after a maximal inspiration"
    ],
    "tar": "السعة الحيوية (vital capacity) بيتعرّف إنها ________"
   },
   {
    "q": "Vital capacity equals ________",
    "a": "Tidal volume + inspiratory reserve volume + expiratory reserve volume",
    "img": "img/spi_cap7.jpg",
    "d": [
     "Tidal volume + inspiratory reserve volume + residual volume",
     "Tidal volume + expiratory reserve volume + residual volume",
     "Inspiratory reserve volume + expiratory reserve volume + residual volume"
    ],
    "tar": "السعة الحيوية بتساوي ________"
   },
   {
    "q": "The value of vital capacity is ________",
    "a": "4600 ml",
    "img": "img/spi_cap7.jpg",
    "d": [
     "3500 ml",
     "5800 ml",
     "2300 ml"
    ],
    "tar": "قيمة السعة الحيوية ________"
   },
   {
    "q": "The importance of vital capacity is ________",
    "a": "Index of physical fitness",
    "img": "img/spi_cap7.jpg",
    "d": [
     "Index of renal function",
     "Index of myocardial contractility",
     "Index of liver function"
    ],
    "tar": "أهمية السعة الحيوية ________"
   },
   {
    "q": "Factors affecting vital capacity: ________",
    "a": [
     "Sex, age and height",
     "Elasticity of the lungs",
     "Resistance of respiratory passages to air flow",
     "Posture",
     "Condition of respiratory muscles"
    ],
    "img": "img/spi_cap7.jpg",
    "d": [
     "Protein intake",
     "Blood urea level",
     "Serum creatinine",
     "Heart rate at rest",
     "Blood pH"
    ],
    "topic": "a factor affecting vital capacity",
    "tar": "العوامل اللي بتأثر على السعة الحيوية: ________"
   },
   {
    "q": "Capacity 8 is called ________",
    "a": "Total lung capacity",
    "img": "img/spi_cap8.jpg",
    "d": [
     "Vital capacity",
     "Functional residual capacity",
     "Inspiratory capacity"
    ],
    "tar": "السعة رقم 8 اسمها ________"
   },
   {
    "q": "Total lung capacity is defined as ________",
    "a": "The volume of air present in the lung after a maximal inspiration",
    "img": "img/spi_cap8.jpg",
    "d": [
     "The maximal volume that can be expired after a maximal inspiration",
     "The volume of air remaining in the lung after normal expiration",
     "The maximal volume of air that can be inspired after normal inspiration"
    ],
    "tar": "السعة الكلية للرئتين بيتعرّف إنها ________"
   },
   {
    "q": "Total lung capacity equals ________",
    "a": "Tidal volume + inspiratory reserve volume + expiratory reserve volume + residual volume",
    "img": "img/spi_cap8.jpg",
    "d": [
     "Tidal volume + inspiratory reserve volume + expiratory reserve volume",
     "Tidal volume + expiratory reserve volume + residual volume",
     "Inspiratory reserve volume + expiratory reserve volume + residual volume"
    ],
    "tar": "السعة الكلية للرئتين بتساوي ________"
   },
   {
    "q": "The value of total lung capacity is ________",
    "a": "5800 ml",
    "img": "img/spi_cap8.jpg",
    "d": [
     "4600 ml",
     "5000 ml",
     "3500 ml"
    ],
    "tar": "قيمة السعة الكلية للرئتين ________"
   }
  ]
 },
 {
  "id": "renal",
  "name": "Renal function tests",
  "ar": "وظائف الكلى",
  "desc": "Urine, clearance, urea & creatinine, urine contents",
  "color": "blue",
  "questions": [
   {
    "q": "Normal urine volume is ________",
    "a": "1 - 2 liters/24 hours",
    "d": [
     "0.5 - 1 liter/24 hours",
     "2 - 3 liters/24 hours",
     "3 - 4 liters/24 hours"
    ],
    "tar": "حجم البول الطبيعي ________"
   },
   {
    "q": "A urine volume below 400 ml/day is called ________",
    "a": "Oliguria",
    "d": [
     "Polyuria",
     "Anuria",
     "Nocturia"
    ],
    "tar": "حجم بول أقل من 400 مل/يوم اسمه ________"
   },
   {
    "q": "A urine volume above 2.5 liters/day is called ________",
    "a": "Polyuria",
    "d": [
     "Oliguria",
     "Anuria",
     "Dysuria"
    ],
    "tar": "حجم بول أكتر من 2.5 لتر/يوم اسمه ________"
   },
   {
    "q": "Normal pH of urine is ________",
    "a": "4.6 - 8 (average 6)",
    "d": [
     "1 - 3",
     "7.35 - 7.45",
     "8 - 10"
    ],
    "tar": "الـ pH الطبيعي للبول ________"
   },
   {
    "q": "In normal urine, the red blood cell amount is ________",
    "a": "0 - 5 per high power field",
    "d": [
     "0 - 2 per high power field",
     "5 - 10 per high power field",
     "10 - 20 per high power field"
    ],
    "tar": "عدد كريات الدم الحمرا في البول الطبيعي ________"
   },
   {
    "q": "The abnormal contents in urine are ________",
    "a": [
     "Albuminuria",
     "Glucosuria",
     "Hematuria",
     "Pyuria",
     "Ketonuria"
    ],
    "note": "The sheet says \"two abnormal contents\" but lists five. Write five.",
    "d": [
     "Urea",
     "Creatinine",
     "Sodium ions",
     "Water",
     "Epithelial cells"
    ],
    "topic": "an abnormal content of urine",
    "tar": "المحتويات غير الطبيعية في البول هي ________"
   },
   {
    "q": "Renal blood flow is measured by determination of ________",
    "a": "PAHA clearance",
    "d": [
     "Inulin clearance",
     "Creatinine clearance",
     "Urea clearance"
    ],
    "tar": "الـ renal blood flow بيتقاس بتحديد ________"
   },
   {
    "q": "Glomerular filtration rate is measured by determination of ________",
    "a": "Inulin & creatinine clearance",
    "d": [
     "PAHA clearance",
     "Urea clearance",
     "Glucose clearance"
    ],
    "tar": "الـ glomerular filtration rate بيتقاس بتحديد ________"
   },
   {
    "q": "Glomerular filtration rate is defined as ________",
    "a": "The volume of fluid filtered from the renal glomerular capillaries into the Bowman's capsule per unit time",
    "d": [
     "The volume of fluid reabsorbed from the renal tubules per unit time",
     "The volume of blood flowing through the kidney per unit time",
     "The volume of urine excreted per unit time"
    ],
    "tar": "الـ glomerular filtration rate بيتعرّف إنه ________"
   },
   {
    "q": "The normal value of glomerular filtration rate is ________",
    "a": "125 ml/min or 180 L/day",
    "d": [
     "75 ml/min or 108 L/day",
     "180 ml/min or 260 L/day",
     "250 ml/min or 360 L/day"
    ],
    "tar": "القيمة الطبيعية للـ glomerular filtration rate ________"
   },
   {
    "q": "Normal blood urea is ________",
    "a": "20 - 40 mg/dl",
    "d": [
     "5 - 15 mg/dl",
     "40 - 60 mg/dl",
     "60 - 100 mg/dl"
    ],
    "tar": "اليوريا الطبيعية في الدم ________"
   },
   {
    "q": "Blood urea is a poor kidney function test as ________",
    "a": "It varies with protein intake",
    "d": [
     "It is not filtered by the glomerulus",
     "It is secreted by the renal tubules",
     "It is affected by muscle mass"
    ],
    "tar": "اليوريا في الدم اختبار ضعيف لوظائف الكلى لأنه ________"
   },
   {
    "q": "A raised creatinine level indicates ________",
    "a": "Poor renal function",
    "d": [
     "Good renal function",
     "Renal stones",
     "Urinary tract infection"
    ],
    "tar": "ارتفاع الكرياتينين بيدل على ________"
   },
   {
    "q": "Renal failure is defined as ________",
    "a": "Progressive loss of renal function",
    "d": [
     "Sudden cessation of urine flow for 24 hours",
     "Inflammation of the glomeruli",
     "Progressive loss of liver function"
    ],
    "tar": "الفشل الكلوي بيتعرّف إنه ________"
   },
   {
    "q": "Renal failure is characterized by ________",
    "a": "Oliguria",
    "d": [
     "Polyuria",
     "Hematuria",
     "Glycosuria"
    ],
    "tar": "الفشل الكلوي بيتميز بـ ________"
   },
   {
    "q": "The other characteristic of renal failure is ________",
    "a": "Fluid and electrolyte imbalance",
    "d": [
     "Proteinuria and hematuria",
     "Hyperglycemia and ketonuria",
     "Hypertension and bradycardia"
    ],
    "tar": "صفة تانية للفشل الكلوي ________"
   },
   {
    "q": "Presence of a large amount of albumin in urine is called ________",
    "a": "Albuminuria",
    "d": [
     "Glucosuria",
     "Hematuria",
     "Ketonuria"
    ],
    "tar": "وجود كمية كبيرة من الألبيومين في البول اسمه ________"
   },
   {
    "q": "Albuminuria is due to ________",
    "a": "Renal disease",
    "d": [
     "Diabetes mellitus",
     "Urinary tract infection",
     "Kidney stones"
    ],
    "tar": "الألبيومين في البول سببه ________"
   },
   {
    "q": "Presence of glucose in urine is called ________",
    "a": "Glucosuria",
    "d": [
     "Albuminuria",
     "Ketonuria",
     "Hematuria"
    ],
    "tar": "وجود جلوكوز في البول اسمه ________"
   },
   {
    "q": "Glucosuria indicates ________",
    "a": "Diabetes mellitus",
    "d": [
     "Renal disease",
     "Urinary tract infection",
     "Diabetes insipidus"
    ],
    "tar": "الجلوكوز في البول بيدل على ________"
   },
   {
    "q": "Presence of ketone bodies in urine is called ________",
    "a": "Ketonuria",
    "d": [
     "Glucosuria",
     "Albuminuria",
     "Pyuria"
    ],
    "tar": "وجود أجسام كيتونية في البول اسمه ________"
   },
   {
    "q": "Ketonuria indicates ________",
    "a": "Diabetes mellitus",
    "d": [
     "Renal disease",
     "Urinary tract infection",
     "Liver cirrhosis"
    ],
    "tar": "الكيتون في البول بيدل على ________"
   },
   {
    "q": "Presence of red blood cells (more than 10/HPF) in urine is called ________",
    "a": "Hematuria",
    "img": "img/renal_cells.jpg",
    "d": [
     "Pyuria",
     "Ketonuria",
     "Albuminuria"
    ],
    "tar": "وجود كريات دم حمرا (أكتر من 10/HPF) في البول اسمه ________"
   },
   {
    "q": "Hematuria indicates ________",
    "a": "Kidney disease, stones, tumors",
    "img": "img/renal_cells.jpg",
    "d": [
     "Urinary tract infection",
     "Diabetes mellitus",
     "Renal glycosuria"
    ],
    "tar": "الدم في البول (hematuria) بيدل على ________"
   },
   {
    "q": "Presence of white blood cells (more than 10/HPF) in urine is called ________",
    "a": "Pyuria",
    "img": "img/renal_cells.jpg",
    "d": [
     "Hematuria",
     "Glucosuria",
     "Ketonuria"
    ],
    "tar": "وجود كريات دم بيضا (أكتر من 10/HPF) في البول اسمه ________"
   },
   {
    "q": "Pyuria indicates ________",
    "a": "Urinary tract infection",
    "img": "img/renal_cells.jpg",
    "d": [
     "Kidney stones",
     "Diabetes mellitus",
     "Renal failure"
    ],
    "tar": "الصديد في البول (pyuria) بيدل على ________"
   }
  ]
 },
 {
  "id": "temp",
  "name": "Body temperature",
  "ar": "درجة الحرارة",
  "desc": "Thermometers, oral errors, sites & physiological variations",
  "color": "red",
  "questions": [
   {
    "q": "The figure shows ________",
    "a": "Mercury thermometer",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Digital thermometer",
     "Tympanic thermometer",
     "Temporal artery thermometer"
    ],
    "tar": "الشكل اللي فوق بيوضح ________"
   },
   {
    "q": "The thermometer is used to ________",
    "a": "Measure body temperature",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Measure arterial blood pressure",
     "Measure pulse rate",
     "Measure respiratory rate"
    ],
    "tar": "الترمومتر بيستخدم في ________"
   },
   {
    "q": "The sites for measurement are ________",
    "a": "Oral, rectal and axillary",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Oral, tympanic and axillary",
     "Rectal, tympanic and temporal",
     "Oral, rectal and tympanic"
    ],
    "tar": "أماكن القياس هي ________"
   },
   {
    "q": "The normal value ranges from ________",
    "a": "36.5 to 37.2 °C",
    "img": "img/temp_thermometer.jpg",
    "d": [
     "35 - 36 °C",
     "37.5 - 38.5 °C",
     "38 - 39 °C"
    ],
    "tar": "القيمة الطبيعية بتتراوح من ________"
   },
   {
    "q": "Other types of thermometers include ________",
    "a": [
     "Temporal artery thermometer",
     "Chemical thermometer",
     "Digital thermometer",
     "Tympanic thermometer"
    ],
    "img": "img/temp_thermometer.jpg",
    "d": [
     "Sphygmomanometer",
     "Spirometer",
     "Stethoscope",
     "Electrocardiograph"
    ],
    "topic": "a type of thermometer",
    "tar": "أنواع تانية من الترمومترات منها ________"
   },
   {
    "q": "Causes of a false low oral reading: ________",
    "a": [
     "Incomplete closure of the mouth",
     "Breathing through the mouth",
     "Eating cold substances just before measurement"
    ],
    "img": "img/temp_oral.jpg",
    "d": [
     "Eating warm things just before measurement",
     "Incomplete shaking of the thermometer",
     "Oxygen administration",
     "Recent rectal surgery",
     "Diarrhea"
    ],
    "topic": "a cause of a false low oral reading",
    "tar": "أسباب القراءة الفموية المنخفضة الغلط: ________"
   },
   {
    "q": "Causes of a false high oral reading: ________",
    "a": [
     "Eating warm things just before measurement",
     "Incomplete shaking of the thermometer"
    ],
    "img": "img/temp_oral.jpg",
    "d": [
     "Eating cold substances just before measurement",
     "Breathing through the mouth",
     "Incomplete closure of the mouth",
     "Axilla is moist",
     "Colostomy"
    ],
    "topic": "a cause of a false high oral reading",
    "tar": "أسباب القراءة الفموية المرتفعة الغلط: ________"
   },
   {
    "q": "When you don't take oral temperature: ________",
    "a": [
     "Unconscious person",
     "Surgery or injury of the mouth",
     "Restless, confused, or disoriented",
     "Face paralyzed on one side",
     "Nausea or vomiting",
     "Mouth breather",
     "Oxygen administration"
    ],
    "img": "img/temp_oral.jpg",
    "note": "The answer boxes are mixed up in the sheet; this is the correct grouping.",
    "d": [
     "Immediately after the patient bathes",
     "Axilla is moist",
     "Recent rectal surgery",
     "Colostomy",
     "Diarrhea or constipation"
    ],
    "topic": "a condition in which you don't take the oral temperature",
    "tar": "إمتى متاخدش درجة الحرارة من الفم: ________"
   },
   {
    "q": "Rectal temperature is ________ than oral temperature",
    "a": "1/2 degree higher",
    "img": "img/temp_rectal.jpg",
    "d": [
     "1/2 degree lower",
     "1 degree higher",
     "The same as oral temperature"
    ],
    "tar": "درجة حرارة المستقيم ________ من درجة حرارة الفم"
   },
   {
    "q": "Axillary temperature is ________ than oral temperature",
    "a": "1/2 degree lower",
    "img": "img/temp_rectal.jpg",
    "d": [
     "1/2 degree higher",
     "1 degree lower",
     "The same as oral temperature"
    ],
    "tar": "درجة حرارة الإبط ________ من درجة حرارة الفم"
   },
   {
    "q": "When you don't take axillary temperature: ________",
    "a": [
     "Immediately after the patient bathes",
     "Axilla is moist"
    ],
    "img": "img/temp_rectal.jpg",
    "d": [
     "Unconscious person",
     "Mouth breather",
     "Recent rectal surgery",
     "Colostomy",
     "Oxygen administration"
    ],
    "topic": "a condition in which you don't take the axillary temperature",
    "tar": "إمتى متاخدش درجة الحرارة من الإبط: ________"
   },
   {
    "q": "When you don't take rectal temperature: ________",
    "a": [
     "Person has diarrhea or constipation",
     "Rectal injury",
     "Recent rectal surgery",
     "Colostomy",
     "Very restless, agitated",
     "Comatose patients"
    ],
    "img": "img/temp_rectal.jpg",
    "d": [
     "Mouth breather",
     "Oxygen administration",
     "Unconscious person",
     "Axilla is moist",
     "Immediately after the patient bathes"
    ],
    "topic": "a condition in which you don't take the rectal temperature",
    "tar": "إمتى متاخدش درجة الحرارة من المستقيم: ________"
   },
   {
    "q": "What are the physiological variations of the normal temperature value?",
    "a": [
     "Age: infant 0.5 °C more than normal; old age subnormal temperature",
     "Sex: female body temperature is slightly low",
     "Diurnal variations: up to 1.5 °C, lowest in early morning and maximum in evening",
     "Circannual rhythm: temperature varies with the change of seasons",
     "Exercise: can increase up to 40 - 41 °C",
     "Emotional factors: can increase up to 2 °C",
     "Disease: increase in hyperthyroidism, decrease in hypothyroidism"
    ],
    "d": [
     "Protein intake",
     "Blood urea level",
     "Resistance of respiratory passages",
     "Serum creatinine",
     "Glomerular filtration rate"
    ],
    "topic": "a physiological variation of the normal body temperature",
    "tar": "إيه التغيرات الفسيولوجية للقيمة الطبيعية لدرجة الحرارة؟"
   }
  ]
 }
];

const ZAYTOUNA = [
 {
  "sec": "ECG",
  "ar": "رسم القلب",
  "points": [
   "P-R interval = <b>0.1 - 0.2 s</b> · prolonged in <b>1st degree AV block</b>",
   "QRS = <b>ventricular depolarization</b> · T wave = <b>ventricular repolarization</b> · P wave = <b>atrial depolarization</b>",
   "S-T segment is <b>isoelectric</b> · raised or depressed in <b>myocardial injury</b>",
   "6 indications: heart rate · arrhythmia · myocardial ischemia · electrolyte imbalance · drug toxicity · fitness for surgery",
   "Bipolar: I = right arm → left arm · II = right arm → left leg · III = left arm → left leg",
   "aVR / aVL / aVF = augmented voltage <b>right / left / foot</b>"
  ]
 },
 {
  "sec": "Pulse",
  "ar": "النبض",
  "points": [
   "Adult <b>60 - 90</b>/min · newborn <b>100 - 180</b>/min · tachycardia <b>> 100</b> · bradycardia <b>< 60</b>",
   "Tachycardia: sympathetic stimulation · fever · hyperthyroidism · anemia",
   "Bradycardia: vagal stimulation · hypothyroidism · hypothermia",
   "8 sites: carotid · temporal · brachial · radial · femoral · popliteal · pedal · apex of the heart",
   "10 factors affect the pulse rate (age, sex, exercise, fever, smoking, position, emotions, body size, medication, CVS disease/diabetes)"
  ]
 },
 {
  "sec": "Blood pressure",
  "ar": "ضغط الدم",
  "points": [
   "Normal <b>120/80 mm Hg</b> · above <b>140/90</b> = hypertension",
   "Palpatory method: <b>does NOT measure diastolic</b> + <b>not accurate</b> → the other method is the auscultatory",
   "Korotkoff sounds: <b>1st = systolic</b>, <b>last = diastolic</b>, over the <b>brachial artery</b>",
   "Sites: radial · brachial · popliteal · posterior tibial · dorsalis pedis",
   "9 precautions before measurement (no eating/drinking/smoking, rest, no talking, empty bladder, feet flat, arm on table, snug cuff, bare skin)"
  ]
 },
 {
  "sec": "Pulmonary",
  "ar": "وظائف الرئة",
  "points": [
   "Volumes: TV <b>500</b> · IRV <b>3000</b> · ERV <b>1100</b> · RV <b>not given in the sheet</b> (~1200)",
   "Capacities: IC <b>3500</b> = TV+IRV · FRC <b>2300</b> = ERV+RV · VC <b>4600</b> = TV+IRV+ERV · TLC <b>5800</b> = all four",
   "VC = <b>index of physical fitness</b> · factors: sex/age/height, lung elasticity, airway resistance, posture, respiratory muscles",
   "RV: maintains aeration between breaths · <b>increases in bronchial asthma</b> · medico-legal: babies born dead have no RV"
  ]
 },
 {
  "sec": "Renal",
  "ar": "الكلى",
  "points": [
   "Urine <b>1 - 2 L/24 h</b> · <b>< 400 ml</b> = oliguria · <b>> 2.5 L</b> = polyuria · pH <b>4.6 - 8</b> (average 6)",
   "RBC normal <b>0 - 5 /HPF</b> · <b>> 10</b> RBC = hematuria · <b>> 10</b> WBC = pyuria",
   "Renal blood flow = <b>PAHA</b> clearance · GFR = <b>inulin & creatinine</b> = <b>125 ml/min = 180 L/day</b>",
   "Blood urea <b>20 - 40 mg/dl</b> (poor test: varies with protein intake) · raised creatinine = <b>poor renal function</b>",
   "5 abnormal contents: albumin · glucose · blood · pus · ketones (the sheet says \"two\" — write five)",
   "Renal failure = <b>progressive loss of renal function</b> → oliguria + fluid and electrolyte imbalance"
  ]
 },
 {
  "sec": "Temperature",
  "ar": "الحرارة",
  "points": [
   "Normal <b>36.5 - 37.2 °C</b> · rectal <b>½ higher</b> · axillary <b>½ lower</b>",
   "False low oral: mouth not closed · mouth breathing · cold food · False high: hot food · thermometer not shaken down",
   "Never oral: unconscious · mouth surgery/injury · restless/confused · facial paralysis · vomiting · mouth breather · oxygen",
   "Variations: infant <b>+0.5</b> · diurnal up to <b>1.5</b> (lowest early morning) · exercise <b>40 - 41</b> · emotions <b>2 °C</b> · hyper/hypothyroidism"
  ]
 }
];

const TRAPS = [
 "p29 says \"two abnormal contents in urine\" then lists <b>five</b> — write five.",
 "p35 answer boxes are scrambled — group them: false low / false high / when not to use oral.",
 "The sheet asks \"Normal arterial blood pressure\" twice (p19, p20) — one answer: 120/80.",
 "Residual volume has <b>no number</b> in the sheet — derived 5800 − 4600 = 1200 ml."
];
