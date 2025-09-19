const fs = require('fs');
const path = require('path');

// students.json 파일 로드
const studentsPath = path.join(__dirname, 'assets', 'data', 'students.json');
let studentsData = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));

console.log(`시작 학생 수: ${studentsData.length}명`);

// 중복 제거 (ID 기준)
const uniqueStudents = [];
const seenIds = new Set();

studentsData.forEach(student => {
    if (!seenIds.has(student.id)) {
        uniqueStudents.push(student);
        seenIds.add(student.id);
    }
});

console.log(`중복 제거 후 학생 수: ${uniqueStudents.length}명`);

// 학원별로 분리
let talkingstarStudents = uniqueStudents.filter(student => student.Academy === 'Talkingstar');
let otherStudents = uniqueStudents.filter(student => student.Academy !== 'Talkingstar');

console.log(`Talkingstar 학생: ${talkingstarStudents.length}명`);
console.log(`다른 학원 학생: ${otherStudents.length}명`);

// 사용자가 지정한 순서
const orderedNames = [
    "옥혜리", "한아란", "고이담", "김하준", "김예림", "오하린", "이로이",
    "사공윤", "이지온", "윤가온", "윤민서", "노찬솔", "정우영", "이민서", "하정원",
    "정세빈", "송현승", "오주안", "김연서", "김초원", "조윤설", "정호원", "박수현",
    "정지호", "신연두", "최지웅", "오유빈", "옥은성", "최하윤", "추연서", "하주원",
    "박지환", "이서준", "이규연", "박시완", "최예준", "정현우", "송현준", "조예린",
    "성보민", "양예준", "조아름", "이재성", "이우재", "최서윤", "박은찬", "김유나",
    "문지유", "최현규"
];

// 지정된 순서대로 토킹스타 학생 재배열
let reorderedTalkingstar = [];
let remainingTalkingstar = [...talkingstarStudents];

orderedNames.forEach((name, index) => {
    const studentIndex = remainingTalkingstar.findIndex(s => s.student_name === name);

    if (studentIndex !== -1) {
        const student = remainingTalkingstar.splice(studentIndex, 1)[0];
        const newId = `talk${(index + 1).toString().padStart(3, '0')}`;
        const newKeynumber = `a${(index + 1).toString().padStart(3, '0')}`;

        console.log(`${student.student_name}: ${student.id} -> ${newId}`);

        student.id = newId;
        student.Keynumber = newKeynumber;
        student.password = newId;
        student.index = index + 1;

        reorderedTalkingstar.push(student);
    } else {
        console.log(`⚠️  "${name}" 학생을 찾을 수 없습니다.`);
    }
});

// 나머지 토킹스타 학생들을 뒤에 추가
remainingTalkingstar.forEach((student, index) => {
    const newIndex = reorderedTalkingstar.length + index + 1;
    const newId = `talk${newIndex.toString().padStart(3, '0')}`;
    const newKeynumber = `a${newIndex.toString().padStart(3, '0')}`;

    console.log(`${student.student_name}: ${student.id} -> ${newId} (나머지)`);

    student.id = newId;
    student.Keynumber = newKeynumber;
    student.password = newId;
    student.index = newIndex;

    reorderedTalkingstar.push(student);
});

// 다른 학원 학생들의 index 재조정
otherStudents.forEach((student, index) => {
    student.index = reorderedTalkingstar.length + index + 1;
});

// 전체 데이터 재구성
const finalData = [...reorderedTalkingstar, ...otherStudents];

// 파일에 저장
fs.writeFileSync(studentsPath, JSON.stringify(finalData, null, 2), 'utf8');

console.log('\n정리 완료!');
console.log(`지정 순서 학생: ${orderedNames.length}명`);
console.log(`나머지 토킹스타 학생: ${remainingTalkingstar.length}명`);
console.log(`총 토킹스타 학생: ${reorderedTalkingstar.length}명`);
console.log(`총 학생 수: ${finalData.length}명`);
console.log('파일 저장 완료:', studentsPath);