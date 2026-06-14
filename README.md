# Body Metrics (not creative idea but for learning) | BMI & Body Metrics Calculator

The website is clean, user-friendly, and allows users to calculate their BMI and several other health metrics based on inputted data. The webpage is built with HTML and CSS, and the calculations are done with JavaScript.
notice: no frameworks, no libraries, no installation needed. (PEAK SIMPLICITY)

---

## What it does

The user provides their height, weight, age, sex, and activity level. When the user clicks the button, the app shows results in real-time:

**Body Mass Index (BMI)** - will use an animated arc gauge.
**Body Fat** - is estimated using the Durenberg formula.
**Basal Metabolic Rate (BMR)** - is determined using the Mifflin-St. Jeor formula.
**Total Daily Energy Expenditure (TDEE)** - is calculated using BMR multiplied by the activity factor.
**Ideal Body Weight** - is calculated using the Devine formula.
**Lean Body Mass** - is calculated using the Boer formula.

The gauge will animate and change color, based on which BMI category the user is currently in: Underweight, Normal, Overweight, Obese. The BMI scale bar located at the bottom of the page, highlights the user's BMI category.

---

## Project structure

```
bmi-project/
├── index.html
├── style.css
├── README.md
└── app.js
```

---

## How to run it
To use this calculator all you have to do is click this link:

This is a stand-alone application and requires no servers or setup, just open the file `index.html` in any web browser, and it's ready to use.
---

## Formulas used

| Metric | Formula |
|---|---|
| BMI | weight(kg) / height(m)² |
| Body fat % | 1.2 × BMI + 0.23 × age − 16.2 (male) or − 5.4 (female) |
| BMR | 10 × weight + 6.25 × height(cm) − 5 × age + 5 (male) or − 161 (female) |
| TDEE | BMR × activity factor |
| Ideal weight | 50 + 2.3 × (height in inches − 60) for male, 45.5 for female |
| Lean body mass | 0.407 × weight + 0.267 × height(cm) − 19.2 (male) |

---

## Units

This application supports both the Metric System of measurement (cm & kg) as well as the Imperial System of measurement (ft, in & lbs). Users can switch between the two measurement systems by using the toggle at the top of the form. All results will automatically update when changing units.

---

## Notes

This calculator is intended to provide estimates only and is based on population formula data.
