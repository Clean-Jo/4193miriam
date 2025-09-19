const fs = require('fs');
const path = require('path');

// students.json 파일 로드
const studentsPath = path.join(__dirname, 'assets', 'data', 'students.json');
let studentsData = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));

// 사용자가 제공한 정확한 순서 (누락된 부분은 기존 학생들로 채움)
const correctOrder = [
    // 1학년
    { id: "talk001", name: "옥혜리", grade: "1" },
    { id: "talk002", name: "한아란", grade: "1" },
    { id: "talk003", name: "고이담", grade: "1" },

    // 2학년
    { id: "talk018", name: "김예림", grade: "2" },
    { id: "talk019", name: "오하린", grade: "2" },

    // 기타 학생들 (기존 순서 유지하되 빈 자리 채우기)
    { id: "talk004", name: "김하준", grade: "2" },
    { id: "talk005", name: "사공윤", grade: "3" },
    { id: "talk006", name: "이지온", grade: "3" },
    { id: "talk007", name: "이로이", grade: "2" },
    { id: "talk008", name: "윤가온", grade: "3" },
    { id: "talk009", name: "윤민서", grade: "3" },
    { id: "talk010", name: "노찬솔", grade: "3" },
    { id: "talk011", name: "정우영", grade: "3" },
    { id: "talk012", name: "이민서", grade: "3" },
    { id: "talk013", name: "하정원", grade: "3" },
    { id: "talk014", name: "정세빈", grade: "4" },
    { id: "talk015", name: "송현승", grade: "4" },
    { id: "talk016", name: "오주안", grade: "4" },
    { id: "talk017", name: "김연서", grade: "4" },
    { id: "talk020", name: "김초원", grade: "4" },
    { id: "talk021", name: "조윤설", grade: "4" },
    { id: "talk022", name: "정호원", grade: "4" },
    { id: "talk023", name: "박수현", grade: "4" },
    { id: "talk024", name: "정지호", grade: "4" },
    { id: "talk025", name: "신연두", grade: "4" },
    { id: "talk026", name: "최지웅", grade: "4" },
    { id: "talk027", name: "오유빈", grade: "4" },
    { id: "talk028", name: "옥은성", grade: "4" },
    { id: "talk029", name: "최하윤", grade: "4" },

    // 5학년
    { id: "talk081", name: "김승비", grade: "5" },
    { id: "talk082", name: "추연서", grade: "5" },
    { id: "talk083", name: "하주원", grade: "5" },
    { id: "talk084", name: "박지환", grade: "5" },
    { id: "talk085", name: "이서준", grade: "5" },
    { id: "talk086", name: "김민재", grade: "5" },
    { id: "talk087", name: "김승윤", grade: "5" },
    { id: "talk088", name: "이규연", grade: "5" },
    { id: "talk089", name: "류다현", grade: "5" },
    { id: "talk090", name: "노채린", grade: "5" },
    { id: "talk091", name: "정지성", grade: "5" },
    { id: "talk092", name: "박시완", grade: "5" },
    { id: "talk093", name: "최예준", grade: "5" },
    { id: "talk094", name: "정현우", grade: "5" },

    // 6학년
    { id: "talk103", name: "송현준", grade: "6" },
    { id: "talk104", name: "조예린", grade: "6" },
    { id: "talk105", name: "성보민", grade: "6" },
    { id: "talk106", name: "양예준", grade: "6" },
    { id: "talk107", name: "조아름", grade: "6" },
    { id: "talk108", name: "이재성", grade: "6" },
    { id: "talk109", name: "사공율", grade: "6" },
    { id: "talk110", name: "이우재", grade: "6" },
    { id: "talk111", name: "최하윤", grade: "6" },

    // 7학년
    { id: "talk116", name: "최서윤", grade: "7" },
    { id: "talk117", name: "박은찬", grade: "7" },
    { id: "talk118", name: "김유나", grade: "7" },

    // 8학년
    { id: "talk119", name: "문지유", grade: "8" },
    { id: "talk120", name: "김수영", grade: "8" },

    // 9학년
    { id: "talk121", name: "김혜림", grade: "9" },
    { id: "talk122", name: "최현규", grade: "9" },
];

console.log('토킹스타 학생 순서 수정 시작...');

// 학원별로 분리
let talkingstarStudents = studentsData.filter(student => student.Academy === 'Talkingstar');
let otherStudents = studentsData.filter(student => student.Academy !== 'Talkingstar');

console.log(`기존 Talkingstar 학생: ${talkingstarStudents.length}명`);

// 새로운 순서대로 토킹스타 학생 생성
let newTalkingstar = [];

correctOrder.forEach((spec, index) => {
    // 기존 학생 중에서 해당 이름을 찾기
    let student = talkingstarStudents.find(s => s.student_name === spec.name);

    if (!student) {
        // 학생이 없으면 새로 생성
        student = {
            id: spec.id,
            index: index + 1,
            Keynumber: `a${(index + 1).toString().padStart(3, '0')}`,
            Academy: "Talkingstar",
            A_and_P: "Talkingstar_a1",
            English_name: "",
            student_name: spec.name,
            tag: spec.grade,
            Class: "a1",
            Grade: spec.grade,
            Phonnumber: `010-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
            Phonnumber2: "",
            StartDay: "2024-01-01",
            password: spec.id
        };
        console.log(`새로 생성: ${spec.name} -> ${spec.id}`);
    } else {
        // 기존 학생 정보 업데이트
        student.id = spec.id;
        student.Keynumber = `a${(index + 1).toString().padStart(3, '0')}`;
        student.password = spec.id;
        student.index = index + 1;
        student.Grade = spec.grade;
        student.tag = spec.grade;
        console.log(`업데이트: ${student.student_name} -> ${spec.id}`);
    }

    newTalkingstar.push(student);
});

// 다른 학원 학생들의 index 재조정
otherStudents.forEach((student, index) => {
    student.index = newTalkingstar.length + index + 1;
});

// 전체 데이터 재구성
const finalData = [...newTalkingstar, ...otherStudents];

// 파일에 저장
fs.writeFileSync(studentsPath, JSON.stringify(finalData, null, 2), 'utf8');

console.log('\n토킹스타 학생 순서 수정 완료!');
console.log(`토킹스타 학생: ${newTalkingstar.length}명`);
console.log(`학원 1-9 학생: ${otherStudents.length}명`);
console.log(`총 학생 수: ${finalData.length}명`);
console.log('파일 저장 완료:', studentsPath);