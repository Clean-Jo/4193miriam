const fs = require('fs');
const path = require('path');

// students.json 파일 로드
const studentsPath = path.join(__dirname, 'assets', 'data', 'students.json');
let studentsData = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));

console.log('토킹스타 ID 정리 시작...');
console.log(`전체 학생 수: ${studentsData.length}명`);

// Talkingstar 학생들만 필터링하고 정렬
let talkingstarStudents = studentsData.filter(student => student.Academy === 'Talkingstar');
let otherStudents = studentsData.filter(student => student.Academy !== 'Talkingstar');

console.log(`Talkingstar 학생 수: ${talkingstarStudents.length}명`);

// 기존 토킹스타 학생들을 이름순으로 정렬 (일관성을 위해)
talkingstarStudents.sort((a, b) => {
    if (a.student_name < b.student_name) return -1;
    if (a.student_name > b.student_name) return 1;
    return 0;
});

// 토킹스타 학생들의 ID를 talk001부터 순서대로 재할당
talkingstarStudents.forEach((student, index) => {
    const newId = `talk${(index + 1).toString().padStart(3, '0')}`;
    const newKeynumber = `a${(index + 1).toString().padStart(3, '0')}`;

    console.log(`${student.student_name}: ${student.id} -> ${newId}`);

    student.id = newId;
    student.Keynumber = newKeynumber;
    student.password = newId;
    student.index = index + 1;
});

// 다른 학원 학생들의 index 재조정 (토킹스타 다음부터)
otherStudents.forEach((student, index) => {
    student.index = talkingstarStudents.length + index + 1;
});

// 전체 데이터 재구성 (Talkingstar 먼저, 그 다음 학원 1-9)
const finalData = [...talkingstarStudents, ...otherStudents];

// 파일에 저장
fs.writeFileSync(studentsPath, JSON.stringify(finalData, null, 2), 'utf8');

console.log('\n토킹스타 ID 정리 완료!');
console.log(`토킹스타 학생: talk001 ~ talk${talkingstarStudents.length.toString().padStart(3, '0')} (${talkingstarStudents.length}명)`);
console.log(`학원 1-9 학생: ${otherStudents.length}명`);
console.log(`총 학생 수: ${finalData.length}명`);
console.log('파일이 저장되었습니다:', studentsPath);