let student = {
    name:"Alok",
    age:35,
    course:"Playwrigt"
};
let jsondata =JSON.stringify(student);
console.log(jsondata);
console.log(typeof jsondata);

const jsondata = {"name": "Alok", "age":35};
const studentname =jsondata.parse(jsondata);
console.log(jsondata);
console.log(typeof studentname);


