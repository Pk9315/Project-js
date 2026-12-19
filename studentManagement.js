// Project ---> Student Management Project

const studentDetails = [
    {
        id: 1,
        name: "Sanjeet",
        rollNo: 39,
        class: 12,
        section: "B",
        phoneNumber: "+916587458382",
        address: "Bihar",
        marks:{
            maths: 98,
            english: 60,
            science: 90,
        }
    },
     {
        id: 2,
        name: "Vijay",
        rollNo: 49,
        class: 12,
        section: "B",
        phoneNumber: "+918023561280",
        address: "Delhi",
        marks:{
            maths: 60,
            english: 90,
            science: 70,
        }
    },
     {
        id: 3,
        name: "Rohit",
        rollNo: 35,
        class: 12,
        section: "B",
        phoneNumber: "+918019249955",
        address: "UP",
        marks:{
            maths: 50,
            english: 70,
            science: 70,
        }
    }
]

// Display All student
for(let i = 0; i<studentDetails.length; i++){
    displayAllStudent(studentDetails[i])

}
function displayAllStudent(student){
    console.log("Name: " + student.name + "\n" + "Roll No: " + student.rollNo + "\n" +
        "Class: " + student.class + "\n" + "Section: " + student.section + "\n" + "Phone Number: " + student.phoneNumber +
        "\n" + "Address: " + student.address + "\n------------\n" + "Marks: " + "\n--------\n" + "Maths: " + student.marks.maths + "\n" + "English: " +
        student.marks.english + "\n" + "Science: " + student.marks.science + "\n--------"  
    )
}

// Calculate Total Marks
function calculateTotalMarks(student){
   let totalMarks = student.marks.maths + student.marks.english + student.marks.science

   student.totalMarks = totalMarks
   return student

}

for(let i = 0; i <studentDetails.length; i++){
    console.log(calculateTotalMarks(studentDetails[i]))
    console.log(calculatePercentage(studentDetails[i]))
    console.log(calculateGrade(studentDetails[i]))
    console.log(calculateResult(studentDetails[i]))
    
    
}

// Percentage Function 
function calculatePercentage(student){
    let percentage = (student.totalMarks/300)*100
    student.percentage = percentage
    return student
}


// check whether student pass or fail
function calculateResult(student){
    let result;
    if(student.percentage >= 40){
        result = "Pass"
    }else{
        result = "Fail"
    }
    student.result = result
    return student
}

// Grade Calculation
function calculateGrade(student){
    let grade;
    if(student.percentage >= 90){
        grade = "A+"
    }else if(student.percentage >= 80 && student.percentage <= 89.99){
        grade = "A"
    }else if(student.percentage >= 70 && student.percentage <= 79.99){
        grade = "B"
    }else if(student.percentage >= 60 && student.percentage <= 69.99){
        grade = "C"
    }else{
        grade = "D"
    }
    student.grade = grade
    return student
}

function getStudentTop(stu){
    let highestScoring = stu[0]
    for(let i = 1; i <stu.length; i++){
        if(stu[i].totalMarks > highestScoring.totalMarks){
            highestScoring = stu[i]
        }
    }
    return highestScoring
}

// Find the top scoring student
function findTopScoringStudent(student){
    let studentScoringHighest = getStudentTop(student)
    console.log("Name: " + studentScoringHighest.name + "\n" + "Roll No: " + studentScoringHighest.rollNo + "\n" + 
        "Class: " + studentScoringHighest.class + "\n" + "Section: " + studentScoringHighest.section + "\n" +
        "Phone Number: " + studentScoringHighest.phoneNumber + "\n" + "Address: " + studentScoringHighest.address + "\n-------\n" + 
        "Marks: "+ "\n-------\n" + "Maths: " + studentScoringHighest.marks.maths + "\n" + "English: " +studentScoringHighest.marks.english + "\n" + 
        "Science: " + studentScoringHighest.marks.science + "\n----------\n" + "Total Marks: " + studentScoringHighest.totalMarks + "\n" + 
        "Percentage: " + studentScoringHighest.percentage + "\n" + "Result: " +studentScoringHighest.result + "\n" + "Grade: " + studentScoringHighest.grade + "\n--------\n"
    )
}
findTopScoringStudent(studentDetails)


function searchStudentByName(students, searchName){
    let i = 0
    while(i < students.length){
        if(students[i].name === searchName){
            return students[i]
        }
        i++
    }
    return null;
}
console.log(searchStudentByName(studentDetails, "Vijay"))
console.log(searchStudentByName(studentDetails, "Rohit"))
// console.log(searchStudentByName(studentDetails, "Amit"))

// Generate Student Report 
function generateStudentReport(student) {
    console.log(
        "Name: " + student.name + "\n" +
        "Roll No: " + student.rollNo + "\n" +
        "Maths: " + student.marks.maths + "\n" +
        "English: " + student.marks.english + "\n" +
        "Science: " + student.marks.science + "\n" +
        "Total Marks: " + student.totalMarks + "\n" +
        "Percentage: " + student.percentage + "\n" +
        "Result: " + student.result + "\n" +
        "Grade: " + student.grade
    );
}

generateStudentReport(studentDetails[0])
console.log("---------------------------")
generateStudentReport(studentDetails[1])

// Count Passed Students
console.log("-----------------------")
function getTotalPassedStudents(student){
    let count = 0
    for(let i = 0; i < student.length; i++){
        if(student[i].result === "Pass"){
            count++
        }
    }
    return count
}
console.log("Number of Passed Students", getTotalPassedStudents(studentDetails))

console.log("----------------------------")
// Count Failed Students

function getTotalFailedStudents(student){
    let count = 0
    for(let i = 0; i<student.length; i++){
        if(student[i].result === "Fail"){
            count++
        }
    }
    return count
}
console.log("Number of Failed Students: ", getTotalFailedStudents(studentDetails))

// Calculation Class Average

function calculationClassAverage(student){
    let classAverage = 0
    
    for(let i = 0; i < student.length; i++){
        classAverage += student[i].percentage
    }
    let averagePercentage =  classAverage / student.length
    return averagePercentage
}
console.log("Class Average: ", calculationClassAverage(studentDetails))

console.log("---------------------------------")

function getStudentLowest(student){
    let lowestStudent = student[0]
    for(let i = 1; i<student.length; i++){
        if(student[i].totalMarks < lowestStudent.totalMarks){
            lowestStudent = student[i]
        }
    }
    return lowestStudent
}
console.log("Lowest Scoring Student: ", getStudentLowest(studentDetails))

// Complete Class Report.
console.log("---------------------------------")

function generateClassReport(student){
    let totalStudents = student.length
    console.log("Total Student: " + totalStudents + "\n" + "Total Passed Student: " + getTotalPassedStudents(student)+ "\n" + 
    "Total Failed Student: " + getTotalFailedStudents(student)+ "\n" + 
    "Calculate Class Average: " + calculationClassAverage(student)+ "\n" + 
    "Student Top: " + getStudentTop(student).name+ "-" + getStudentTop(student).totalMarks + "\n" + 
    "Student lowest Scoring: " + getStudentLowest(student).name +"-" + getStudentLowest(student).totalMarks)
}
generateClassReport(studentDetails)


// Test case
studentDetails[2].marks.maths = 20
studentDetails[2].marks.english = 10
studentDetails[2].marks.science = 15

console.log(studentDetails)

console.log(calculateTotalMarks(studentDetails[2]))
console.log(calculatePercentage(studentDetails[2]))
console.log(calculateGrade(studentDetails[2]))
console.log(calculateResult(studentDetails[2]))

console.log(getTotalPassedStudents(studentDetails))
console.log(getTotalFailedStudents(studentDetails))
console.log(calculationClassAverage(studentDetails))
generateClassReport(studentDetails)