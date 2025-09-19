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
    "김용우",     // talk008
    "사공윤",     // talk009
    "이지온",     // talk010
    "윤가온",     // talk011
    "윤민서",     // talk012
    "노찬솔",     // talk013
    "정우영",     // talk014
    "이민서",     // talk015
    "하정원",     // talk016
    "정세빈",     // talk017
    "송현승",     // talk018
    "김가영",     // talk019
    "오주안",     // talk020
    "김도담",     // talk021
    "김연서",     // talk022
    "김초원",     // talk023
    "조윤설",     // talk024
    "정호원",     // talk025
    "박수현",     // talk026
    "정지호",     // talk027
    "신연두",     // talk028
    "최지웅",     // talk029
    "김다희",     // talk030
    "오유빈",     // talk031
    "옥은성",     // talk032
    "최하윤",     // talk033
    "김승비",     // talk034
    "추연서",     // talk035
    "하주원",     // talk036
    "박지환",     // talk037
    "이서준",     // talk038
    "김민재",     // talk039
    "김승윤",     // talk040
    "이규연",     // talk041
    "류다현",     // talk042
    "노채린",     // talk043
    "박시완",     // talk044
    "최예준",     // talk045
    "정현우",     // talk046
    "송현준",     // talk047
    "조예린",     // talk048
    "성보민",     // talk049
    "양예준",     // talk050
    "조아름",     // talk051
    "이재성",     // talk052
    "사공율",     // talk053
    "이우재",     // talk054
    "최서윤",     // talk055
    "박은찬",     // talk056
    "김유나",     // talk057
    "문지유",     // talk058
    "김수영",     // talk059
    "김혜림",     // talk060
    "최현규",     // talk061
    "박시연",     // talk062
    "김유리"      // talk063
];

console.log('토킹스타 학생 재정렬 시작...');

// Talkingstar 학생들만 필터링
let talkingstarStudents = studentsData.filter(student => student.Academy === 'Talkingstar');
let otherStudents = studentsData.filter(student => student.Academy !== 'Talkingstar');

console.log(`Talkingstar 학생 수: ${talkingstarStudents.length}명`);
console.log(`지정된 순서 학생 수: ${orderedNames.length}명`);

// 순서대로 학생 재배열
let reorderedTalkingstar = [];
let usedStudents = new Set();

// 지정된 순서대로 학생 배치
orderedNames.forEach((name, index) => {
    const student = talkingstarStudents.find(s => s.student_name === name && !usedStudents.has(s.id));
    if (student) {
        const newId = `talk${(index + 1).toString().padStart(3, '0')}`;
        const newKeynumber = `a${(index + 1).toString().padStart(3, '0')}`;

        console.log(`${student.student_name}: ${student.id} -> ${newId}`);

        student.id = newId;
        student.Keynumber = newKeynumber;
        student.password = newId;
        student.index = index + 1;

        reorderedTalkingstar.push(student);
        usedStudents.add(student.id);
    } else {
        console.log(`⚠️  "${name}" 학생을 찾을 수 없습니다.`);
    }
});

// 지정되지 않은 나머지 토킹스타 학생들을 뒤에 추가
const remainingStudents = talkingstarStudents.filter(s => !usedStudents.has(s.id));
remainingStudents.forEach((student, index) => {
    const newIndex = reorderedTalkingstar.length + index + 1;
    const newId = `talk${newIndex.toString().padStart(3, '0')}`;
    const newKeynumber = `a${newIndex.toString().padStart(3, '0')}`;

    console.log(`${student.student_name}: ${student.id} -> ${newId} (나머지 학생)`);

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

console.log('\n토킹스타 학생 재정렬 완료!');
console.log(`지정 순서 학생: ${orderedNames.length}명`);
console.log(`나머지 토킹스타 학생: ${remainingStudents.length}명`);
console.log(`총 토킹스타 학생: ${reorderedTalkingstar.length}명`);
console.log(`총 학생 수: ${finalData.length}명`);
console.log('파일이 저장되었습니다:', studentsPath);