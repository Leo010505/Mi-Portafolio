const profilePic = document.getElementById('profilePic');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeBtn = document.querySelector('.close');

profilePic.addEventListener('click', () => {
    modal.style.display = 'block';
    modalImg.src = profilePic.src;
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const skills = document.querySelectorAll(".progress-bar span");

    const showSkills = () => {
        skills.forEach(skill => {
            let value = skill.getAttribute("data-skill");
            skill.style.width = value + "%";
        });
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                showSkills();
            }
        });
    }, { threshold: 0.5 });

    skills.forEach(skill => {
        observer.observe(skill);
    });
});







