var unit = 'metric';
var gender = 'male';

function setUnit(u) {
    unit = u;

    if (u === 'metric') {
        document.getElementById('button-Metric').classList.add('active');
        document.getElementById('button-Imperial').classList.remove('active');
        document.querySelectorAll('.inputGrid .inputGroup')[0].style.display = '';
        document.querySelectorAll('.inputGrid .inputGroup')[1].style.display = '';
        document.getElementById('imperialHeightGroup').style.display = 'none';
        document.getElementById('imperialWeightGroup').style.display = 'none';
    } else {
        document.getElementById('button-Metric').classList.remove('active');
        document.getElementById('button-Imperial').classList.add('active');
        document.querySelectorAll('.inputGrid .inputGroup')[0].style.display = 'none';
        document.querySelectorAll('.inputGrid .inputGroup')[1].style.display = 'none';
        document.getElementById('imperialHeightGroup').style.display = '';
        document.getElementById('imperialWeightGroup').style.display = '';
    }

    document.getElementById('resultsCard').classList.remove('visible');
}

function setGender(g) {
    gender = g;

    if (g === 'male') {
        document.getElementById('btnMale').classList.add('active');
        document.getElementById('btnFemale').classList.remove('active');
    } else {
        document.getElementById('btnMale').classList.remove('active');
        document.getElementById('btnFemale').classList.add('active');
    }
}

var centerX = 140;
var centerY = 148;
var radius = 110;

function getPointOnCircle(angle, r) {
    var x = centerX + r * Math.cos(angle);
    var y = centerY - r * Math.sin(angle);
    return { x: x, y: y };
}

function buildArcPath(startAngle, endAngle, r) {
    var start = getPointOnCircle(startAngle, r);
    var end = getPointOnCircle(endAngle, r);
    var isLargeArc = Math.abs(endAngle - startAngle) > Math.PI ? 1 : 0;
    return 'M' + start.x.toFixed(2) + ' ' + start.y.toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + isLargeArc + ' 1 ' + end.x.toFixed(2) + ' ' + end.y.toFixed(2);
}

function bmiToAngle(bmi) {
    if (bmi < 16) bmi = 16;
    if (bmi > 40) bmi = 40;
    return Math.PI - ((bmi - 16) / (40 - 16)) * Math.PI;
}

document.getElementById('trackUnder').setAttribute('d', buildArcPath(bmiToAngle(16), bmiToAngle(18.5), radius));
document.getElementById('trackUnder').setAttribute('stroke', '#93C5FD');
document.getElementById('trackNormal').setAttribute('d', buildArcPath(bmiToAngle(18.5), bmiToAngle(25), radius));
document.getElementById('trackNormal').setAttribute('stroke', '#6EE7B7');
document.getElementById('trackOver').setAttribute('d', buildArcPath(bmiToAngle(25), bmiToAngle(30), radius));
document.getElementById('trackOver').setAttribute('stroke', '#FCD34D');
document.getElementById('trackObese').setAttribute('d', buildArcPath(bmiToAngle(30), bmiToAngle(40), radius));
document.getElementById('trackObese').setAttribute('stroke', '#FCA5A5');

var gaugeArc = document.getElementById('gaugeArc');
var fullLength = Math.PI * radius;
gaugeArc.setAttribute('d', buildArcPath(Math.PI, 0, radius));
gaugeArc.style.strokeDasharray = '0 ' + fullLength;

function animateGauge(bmi, color) {
    var angle = bmiToAngle(bmi);
    var filledLength = ((Math.PI - angle) / Math.PI) * fullLength;
    gaugeArc.setAttribute('stroke', color);
    gaugeArc.style.strokeDasharray = filledLength + ' ' + fullLength;
}

function calculate() {
    var heightM;
    var weightKg;
    var age = parseFloat(document.getElementById('age').value) || 30;
    var activityFactor = parseFloat(document.getElementById('activity').value);

    if (unit === 'metric') {
        var cm = parseFloat(document.getElementById('heightCm').value) || 175;
        heightM = cm / 100;
        weightKg = parseFloat(document.getElementById('weightKg').value) || 70;
    } else {
        var ft = parseFloat(document.getElementById('heightFt').value) || 5;
        var inches = parseFloat(document.getElementById('heightIn').value) || 9;
        heightM = (ft * 12 + inches) * 0.0254;
        weightKg = (parseFloat(document.getElementById('weightLbs').value) || 154) * 0.453592;
    }

    var heightCm = heightM * 100;

    var bmi = weightKg / (heightM * heightM);

    var bodyFat = 1.2 * bmi + 0.23 * age - (gender === 'male' ? 16.2 : 5.4);
    if (bodyFat < 3) bodyFat = 3;
    if (bodyFat > 60) bodyFat = 60;

    var bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
    if (gender === 'male') {
        bmr = bmr + 5;
    } else {
        bmr = bmr - 161;
    }
    var tdee = bmr * activityFactor;

    var heightInches = heightM * 39.3701;
    var idealWeight;
    if (gender === 'male') {
        idealWeight = 50 + 2.3 * (heightInches - 60);
    } else {
        idealWeight = 45.5 + 2.3 * (heightInches - 60);
    }
    if (idealWeight < 30) idealWeight = 30;

    var leanMass;
    if (gender === 'male') {
        leanMass = 0.407 * weightKg + 0.267 * heightCm - 19.2;
    } else {
        leanMass = 0.252 * weightKg + 0.473 * heightCm - 48.3;
    }
    if (leanMass < 10) leanMass = 10;

    var category;
    var categoryColor;
    var categoryDotColor;

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryColor = '#3B82F6';
        categoryDotColor = 'var(--underweight)';
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryColor = '#10B981';
        categoryDotColor = 'var(--normal)';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryColor = '#F59E0B';
        categoryDotColor = 'var(--overweight)';
    } else {
        category = 'Obese';
        categoryColor = '#EF4444';
        categoryDotColor = 'var(--obese)';
    }

    animateGauge(bmi, categoryColor);
    document.getElementById('gaugeBmiNumber').textContent = bmi.toFixed(1);
    document.getElementById('gaugeBmiLabel').textContent = category;
    document.getElementById('gaugeBmiLabel').style.color = categoryColor;

    var sexLabel = gender === 'male' ? 'Male' : 'Female';
    document.getElementById('gaugeNote').textContent = 'Age ' + age + ' · ' + sexLabel + ' · ' + heightCm.toFixed(0) + ' cm · ' + weightKg.toFixed(1) + ' kg';

    document.getElementById('mBMI').textContent = bmi.toFixed(1);
    document.getElementById('mBF').textContent = bodyFat.toFixed(1);
    document.getElementById('mBMR').textContent = Math.round(bmr).toLocaleString();
    document.getElementById('mTDEE').textContent = Math.round(tdee).toLocaleString();

    if (unit === 'imperial') {
        document.getElementById('mIdeal').textContent = (idealWeight * 2.20462).toFixed(1);
        document.getElementById('mIdealUnit').textContent = 'lbs';
        document.getElementById('mLBM').textContent = (leanMass * 2.20462).toFixed(1);
        document.getElementById('mLBMUnit').textContent = 'lbs';
    } else {
        document.getElementById('mIdeal').textContent = idealWeight.toFixed(1);
        document.getElementById('mIdealUnit').textContent = 'kg';
        document.getElementById('mLBM').textContent = leanMass.toFixed(1);
        document.getElementById('mLBMUnit').textContent = 'kg';
    }

    var weightUnit = unit === 'imperial' ? 'lbs' : 'kg';
    var weightDiff = weightKg - idealWeight;
    var weightDiffAbs;
    var idealDisplay;
    var leanMassDisplay;

    if (unit === 'imperial') {
        weightDiffAbs = Math.abs(weightDiff * 2.20462).toFixed(1);
        idealDisplay = (idealWeight * 2.20462).toFixed(1);
        leanMassDisplay = (leanMass * 2.20462).toFixed(1);
    } else {
        weightDiffAbs = Math.abs(weightDiff).toFixed(1);
        idealDisplay = idealWeight.toFixed(1);
        leanMassDisplay = leanMass.toFixed(1);
    }

    var info1 = 'Your BMI of <strong>' + bmi.toFixed(1) + '</strong> places you in the <strong>' + category + '</strong> range for your age and sex.';

    var info2;
    if (Math.abs(weightDiff) > 1) {
        var direction = weightDiff > 0 ? 'above' : 'below';
        var dotColor2 = weightDiff > 0 ? 'var(--overweight)' : 'var(--underweight)';
        info2 = { dot: dotColor2, text: 'Your ideal weight is around <strong>' + idealDisplay + ' ' + weightUnit + '</strong>, you are <strong>' + weightDiffAbs + ' ' + weightUnit + ' ' + direction + '</strong> it.' };
    } else {
        info2 = { dot: 'var(--normal)', text: 'You are very close to your ideal weight of <strong>' + idealDisplay + ' ' + weightUnit + '</strong>. Great work!' };
    }

    var info3 = 'Your body burns roughly <strong>' + Math.round(bmr).toLocaleString() + ' kcal</strong> at rest (BMR). With your activity level, your daily caloric need is <strong>' + Math.round(tdee).toLocaleString() + ' kcal</strong>.';
    var info4 = 'Estimated body fat: <strong>' + bodyFat.toFixed(1) + '%</strong>. Lean body mass: <strong>' + leanMassDisplay + ' ' + weightUnit + '</strong>.';

    var infoList = [
        { dot: categoryDotColor, text: info1 },
        info2,
        { dot: '#A78BFA', text: info3 },
        { dot: '#67E8F9', text: info4 }
    ];

    var container = document.getElementById('infoRows');
    container.innerHTML = '';

    for (var i = 0; i < infoList.length; i++) {
        var div = document.createElement('div');
        div.className = 'infoRow';
        div.innerHTML = '<div class="infoDot" style="background:' + infoList[i].dot + '"></div><div class="infoText">' + infoList[i].text + '</div>';
        container.appendChild(div);
    }

    var segments = document.querySelectorAll('.bmiScaleSeg');
    var activeIndex;
    if (bmi < 18.5) {
        activeIndex = 0;
    } else if (bmi < 25) {
        activeIndex = 1;
    } else if (bmi < 30) {
        activeIndex = 2;
    } else {
        activeIndex = 3;
    }

    for (var j = 0; j < segments.length; j++) {
        if (j === activeIndex) {
            segments[j].classList.remove('dim');
        } else {
            segments[j].classList.add('dim');
        }
    }

    var resultsCard = document.getElementById('resultsCard');
    resultsCard.classList.add('visible');

    setTimeout(function () {
        resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        calculate();
    }
});