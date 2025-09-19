const fs = require('fs');
const path = require('path');

// students.json 파일 로드
const studentsPath = path.join(__dirname, 'assets', 'data', 'students.json');
let studentsData = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));

// 사용자가 제공한 순서대로 학생 이름 정리
const orderedNames = [
    "옥혜리",     // talk001
    "한아란",     // talk002
    "고이담",     // talk003
    "김하준",     // talk004
    "김예림",     // talk005
    "오하린",     // talk006
    "이로이",     // talk007
    "사공윤",     // talk008
    "이지온",     // talk009
    "윤가온",     // talk010
    "윤민서",     // talk011
    "노찬솔",     // talk012
    "정우영",     // talk013
    "이민서",     // talk014
    "하정원",     // talk015
    "정세빈",     // talk016
    "송현승",     // talk017
    "오주안",     // talk018
    "김연서",     // talk019
    "김초원",     // talk020
    "조윤설",     // talk021
    "정호원",     // talk022
    "박수현",     // talk023
    "정지호",     // talk024
    "신연두",     // talk025
    "최지웅",     // talk026
    "오유빈",     // talk027
    "옥은성",     // talk028
    "최하윤",     // talk029
    "추연서",     // talk030
    "하주원",     // talk031
    "박지환",     // talk032
    "이서준",     // talk033
    "이규연",     // talk034
    "박시완",     // talk035
    "최예준",     // talk036
    "정현우",     // talk037
    "송현준",     // talk038
    "조예린",     // talk039
    "성보민",     // talk040
    "양예준",     // talk041
    "조아름",     // talk042
    "이재성",     // talk043
    "이우재",     // talk044
    "최서윤",     // talk045
    "박은찬",     // talk046
    "김유나",     // talk047
    "문지유",     // talk048
    "최현규"      // talk049
];

console.log('토킹스타 학생 재정렬 시작...');

// Talkingstar 학생들만 필터링
let talkingstarStudents = studentsData.filter(student => student.Academy === 'Talkingstar');
let otherStudents = studentsData.filter(student => student.Academy !== 'Talkingstar');

console.log(`Talkingstar 학생 수: ${talkingstarStudents.length}명`);
console.log(`지정된 순서 학생 수: ${orderedNames.length}명`);

// 순서대로 학생 재배열
let reorderedTalkingstar = [];
let usedIndexes = new Set();

// 지정된 순서대로 학생 배치
orderedNames.forEach((name, index) => {
    const studentIndex = talkingstarStudents.findIndex(s => s.student_name === name && !usedIndexes.has(talkingstarStudents.indexOf(s)));

    if (studentIndex !== -1) {
        const student = talkingstarStudents[studentIndex];
        const newId = `talk${(index + 1).toString().padStart(3, '0')}`;
        const newKeynumber = `a${(index + 1).toString().padStart(3, '0')}`;

        console.log(`${student.student_name}: ${student.id} -> ${newId}`);

        // 새로운 객체 생성하여 수정
        const updatedStudent = {
            ...student,
            id: newId,
            Keynumber: newKeynumber,
            password: newId,
            index: index + 1
        };

        reorderedTalkingstar.push(updatedStudent);
        usedIndexes.add(studentIndex);
    } else {
        console.log(`⚠️  "${name}" 학생을 찾을 수 없습니다.`);
    }
});

// 지정되지 않은 나머지 토킹스타 학생들을 뒤에 추가
talkingstarStudents.forEach((student, originalIndex) => {
    if (!usedIndexes.has(originalIndex)) {
        const newIndex = reorderedTalkingstar.length + 1;
        const newId = `talk${newIndex.toString().padStart(3, '0')}`;
        const newKeynumber = `a${newIndex.toString().padStart(3, '0')}`;

        console.log(`${student.student_name}: ${student.id} -> ${newId} (나머지 학생)`);

        const updatedStudent = {
            ...student,
            id: newId,
            Keynumber: newKeynumber,
            password: newId,
            index: newIndex
        };

        reorderedTalkingstar.push(updatedStudent);
    }
});

// 다른 학원 학생들의 index 재조정
const adjustedOtherStudents = otherStudents.map((student, index) => ({
    ...student,
    index: reorderedTalkingstar.length + index + 1
}));

// 전체 데이터 재구성
const finalData = [...reorderedTalkingstar, ...adjustedOtherStudents];

// 파일에 저장
fs.writeFileSync(studentsPath, JSON.stringify(finalData, null, 2), 'utf8');

console.log('\n토킹스타 학생 재정렬 완료!');
console.log(`지정 순서 학생: ${orderedNames.length}명`);
console.log(`나머지 토킹스타 학생: ${reorderedTalkingstar.length - orderedNames.length}명`);
console.log(`총 토킹스타 학생: ${reorderedTalkingstar.length}명`);
console.log(`총 학생 수: ${finalData.length}명`);
console.log('파일이 저장되었습니다:', studentsPath);