import {Student} from "../model/student.js";

const students = new Map();



export const addStudent = ({id, name, password}) => {
    if (students.has(id)) {
        return false;
    }
    students.set(id, new Student(id, name, password));
    return true;
}

export const findStudent = (id) => students.get(id);

export const deleteStudent = (id) => {
    const student = students.get(id);
    if (student) {
        students.delete(id);
        return student;
    }
}
export const updateStudent = (id, data) => {
    const student = students.get(id);
    if (student) {
        Object.assign(student, data);
        return student;
    }
}

export const addScore = (id, {examName, score}) => {
    const student = students.get(id);
    if (student) {
        student.scores[examName] = score;
        return student;
    }
}


export const findByName = (name) => {
    const result = [];

    for (const student of students.values()) {
        if (student.name === name) {
            result.push(student);
        }
    }

    return result;
};


export const countByNames = (names) => {
    let count = {};
    for (const name of names) {
        let result = 0;
        for (const student of students.values()) {
            if (student.name === name) {
                result++;
            }
        }
        count[name] = result;
    }
    return count;
}

export const findByMinScore = (exam, minScore) => {
    let result = [];
    for (const student of students.values()) {
        if (student.scores[exam] >= minScore) {
            result.push(student);
        }
    }
    return result;
}

