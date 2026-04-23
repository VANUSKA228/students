let students = [
    {name: 'Семен', surname: 'Ефимов', age: 18, group: 'ИП-31'},
    {name: 'Иван', surname: 'Сеньков', age: 18, group: 'ИП-31'},
    {name: 'Ислам', surname: 'Курбанов', age: 18, group: 'ИП-31'}
];

let currentNumber = 0;

function loadStudent() {
    let student = students[currentNumber];
    document.getElementById('fam').innerHTML = student.surname;
    document.getElementById('imya').innerHTML = student.name;
    document.getElementById('vozr').innerHTML = student.age;
    document.getElementById('grup').innerHTML = student.group;
    currentNumber++;
}