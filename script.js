function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter student details");
        return;
    }

    let li = document.createElement("li");

    li.innerText = "Name: " + name + " | Roll: " + roll;

    document.getElementById("studentList").appendChild(li);
}