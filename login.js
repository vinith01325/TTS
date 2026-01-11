const teacher = {
  username: "teacher",
  password: "teacher123",
};

const students = {
  1: ["Aarav","Ananya","Dev","Diya","Ishaan","Kavya","Rahul","Riya","Yash","Zara"],
  2: ["Aditi","Isha","Kunal","Manish", "Neha", "Pooja", "Rohit", "Saurabh", "Sneha", "Vikas"],
  3: ["Aditya","Bhargav","Deeksha","Devik","Manu","Naveen","Rakesh","Rakul","vidi","Yash"],
  4: ["Anvitha","Bhavith","Gagan","Jaggu","Laksh","Meena","Tanisha","Varun","Vikas","Viksha"],
  5: ["Avenash","Diya","Karthik","Meera","Om","Rohan","Suresh","Tanish","Usha","Visha"],
  6: ["Anvith","Bhavith","Guru","kishan","Nikil","prashanth","Roshan","Saurabh","Suvid","Tarun"],
  7: ["Ananya","Bhuvan","Deva","Hari","Jack","Kumar","Priya","Rohan","Sneha","Tanish"],
  8: ["Adarsh","Chandra","Harsh","Harish","Haritha","Ishan","Nikil","Vidut","Ujjwal","Zayan"],
  9: ["Aditi","Bharat","Dev","Nikhil","Uday","Varun","Vijay","Zara","Zeeshan","Zoya"],
  10:["Ayaan","Bharat","Charu","Diya","Gauri","Harsh","Ishaan","Jay","Kavya","Vidya"],
};

document.getElementById("role").onchange = function () {
  classSelect.style.display = this.value === "student" ? "block" : "none";
};

function login() {
  const role = document.getElementById("role").value;
  const user = username.value.trim();
  const pass = password.value.trim();
  const cls = classSelect.value;

  if (!role || !user || !pass) {
    error.innerText = "All fields required";
    return;
  }

  if (role === "teacher") {
    if (user === teacher.username && pass === teacher.password) {
      localStorage.role = "teacher";
      location = "dashboard.html";
    } else {
      error.innerText = "Invalid teacher credentials";
    }
  }

  if (role === "student") {
    if (!cls) {
      error.innerText = "Select class";
      return;
    }

    if (students[cls].includes(user)) {
      localStorage.role = "student";
      localStorage.student = user;
      localStorage.class = cls;
      location = "dashboard.html";
    } else {
      error.innerText = "Student not found in class";
    }
  }
}