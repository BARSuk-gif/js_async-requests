const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/poll');
xhr.send();

xhr.addEventListener('load', () => {
    if (xhr.status === 200) {
        getAnswersPoll();
    };
})

function getAnswersPoll() {
    const response = JSON.parse(xhr.responseText);
    const pollData = response.data;

    const pollTitle = document.getElementById('poll__title');
    pollTitle.textContent = pollData.title;

    const answers = pollData.answers;
    const pollAnswers = document.getElementById('poll__answers');

    pollAnswers.classList.add('poll__answers_active')

    answers.forEach(answerText => {
        const btnPollAnswer = document.createElement('button');
        btnPollAnswer.className = 'poll__answer';
        btnPollAnswer.textContent = answerText;

        btnPollAnswer.addEventListener('click', () => {
            alert("Спасибо, ваш голос засчитан!");
        });
        
        pollAnswers.appendChild(btnPollAnswer)
    });  
}
