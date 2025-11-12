const form = document.getElementById('form');
form.addEventListener('submit', handleSubmit);

function handleSubmit(e) {
  e.preventDefault();
  
  const gender = getSelectedValue('gender');
  const age = getInputNumberValue('age');
  const weight = getInputNumberValue('weight');
  const height = getInputNumberValue('height');
  const activityLevel = getSelectedValue('activity_level');

  const tmb = Math.round(
    gender === 'female'
    ? (655 + (9.6 * weight) + (1.8 * height) - (4.7 * age))
    : (66 + (13.7 * weight) + (5 * height) - (6.8 * age))
  );
  const maintenance = Math.round(tmb * Number(activityLevel));
  const loseWeight = maintenance - 450;
  const gainWeight = maintenance + 450;

  const layout = `

  <h2>Here is the result: Your basal metabolic rate:</h2>

        <div class="result-content">
          <ul>
            <li>
              Your basal metabolic rate is <strong>${tmb} calories</strong>.
            </li>
            <li>
              To maintain your weight you need to consume an average of <strong>${maintenance} calories</strong>.
            </li>
            <li>
              To lose weight you need to consume an average of <strong>${loseWeight} calories</strong>.
            </li>
            <li>
              To gain weight you need to consume an average of <strong>${gainWeight} calories</strong>.
            </li>
          </ul>
        </div>
  `;

  const result = document.getElementById('result');

  result.innerHTML = layout;
}

function getSelectedValue(id) {
  const select = document.getElementById(id);
  return select.options[select.selectedIndex].value;
}

function getInputNumberValue(id) {
  return Number(document.getElementById(id).value);
}