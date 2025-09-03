let form = document.getElementById('idForm');



 form.addEventListener('submit', function(event) {
    
    event.preventDefault();
    
    let name = document.getElementById('name').value;
    let fatherName = document.getElementById('fatherName').value;
    let rollNumber = document.getElementById('rollNumber').value;
    let gender = document.getElementById('gender').value;
    let course = document.getElementById('course').value;

    document.getElementById('cardName').textContent = name;
    document.getElementById('cardFatherName').textContent = fatherName;
    document.getElementById('cardRollNumber').textContent = rollNumber;
    document.getElementById('cardGender').textContent = gender;
    document.getElementById('cardCourse').textContent = course;

  
    document.getElementById('idCard').style.display = 'block';
  });