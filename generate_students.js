const fs = require('fs');
const path = require('path');

// 기존 학생 데이터 로드
const studentsPath = path.join(__dirname, 'assets', 'data', 'students.json');
let studentsData = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));

// 한국 성씨 목록
const lastNames = ['김', '이', '박', '최', '정', '강', '조', '윤', '장', '임', '한', '오', '서', '신', '권', '황', '안', '송', '류', '전'];

// 한국 이름 목록
const firstNames = ['민준', '서준', '도윤', '예준', '시우', '하준', '주원', '지호', '지후', '준서', '준우', '현우', '도현', '건우', '우진',
    '서연', '하은', '지우', '서윤', '지유', '채원', '지원', '예은', '소율', '수아', '윤서', '민서', '예린', '서영', '유진',
    '민재', '정우', '승우', '승현', '시원', '재윤', '동현', '수현', '지환', '은우', '태윤', '지안', '민혁', '재현', '성민',
    '지아', '윤아', '채연', '시연', '하린', '예원', '가은', '다은', '서희', '수빈', '다인', '하늘', '아린', '나윤', '수연'];

// 랜덤 한국 이름 생성
function generateKoreanName() {
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    return lastName + firstName;
}

// 학년 배치 (1학년이 많도록)
function getRandomGrade() {
    const gradeDistribution = [1,1,1,1,1,2,2,2,3,3,4,5,6,7,8,9,10,11,12];
    return gradeDistribution[Math.floor(Math.random() * gradeDistribution.length)].toString();
}

// 반 배치
function getRandomClass() {
    const classes = ['a1', 'a2', 'a3', 'b1', 'b2', 'c1'];
    return classes[Math.floor(Math.random() * classes.length)];
}

// 학원 1-9 학생 생성 (900명)
function generateAcademyStudents() {
    const academyLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    let newStudents = [];
    let currentIndex = studentsData.length + 1;

    for (let i = 0; i < 9; i++) {
        const academyLetter = academyLetters[i];
        const academyName = `학원${i + 1}`;

        for (let j = 111; j <= 210; j++) {
            const studentId = `${academyLetter}${j}`;
            const keynumber = `${academyLetter.toLowerCase()}${j}`;
            const studentName = generateKoreanName();
            const grade = getRandomGrade();
            const classCode = getRandomClass();

            const student = {
                "id": studentId,
                "index": currentIndex,
                "Keynumber": keynumber,
                "Academy": academyName,
                "A_and_P": `${academyName}_${classCode}`,
                "English_name": "",
                "student_name": studentName,
                "tag": grade,
                "Class": classCode,
                "Grade": grade,
                "Phonnumber": `010-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
                "Phonnumber2": "",
                "StartDay": "2024-01-01",
                "password": studentId
            };

            newStudents.push(student);
            currentIndex++;
        }
    }

    return newStudents;
}

// 토킹스타 추가 학생 생성 (100명)
function generateTalkingstarStudents() {
    let newStudents = [];
    let currentIndex = studentsData.length + 900 + 1; // 기존 + 학원학생들 다음부터

    for (let i = 168; i <= 267; i++) {
        const studentId = `talk${i.toString().padStart(3, '0')}`;
        const keynumber = `a${i.toString().padStart(3, '0')}`;
        const studentName = generateKoreanName();
        const grade = getRandomGrade();
        const classCode = getRandomClass();

        const student = {
            "id": studentId,
            "index": currentIndex,
            "Keynumber": keynumber,
            "Academy": "Talkingstar",
            "A_and_P": `Talkingstar_${classCode}`,
            "English_name": "",
            "student_name": studentName,
            "tag": grade,
            "Class": classCode,
            "Grade": grade,
            "Phonnumber": `010-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
            "Phonnumber2": "",
            "StartDay": "2024-01-01",
            "password": studentId
        };

        newStudents.push(student);
        currentIndex++;
    }

    return newStudents;
}

// 학생 데이터 생성 및 저장
console.log('학생 데이터 생성 중...');

// 학원 1-9 학생 추가
const academyStudents = generateAcademyStudents();
studentsData = studentsData.concat(academyStudents);
console.log(`학원 1-9 학생 ${academyStudents.length}명 추가됨`);

// 토킹스타 학생 추가
const talkingstarStudents = generateTalkingstarStudents();
studentsData = studentsData.concat(talkingstarStudents);
console.log(`토킹스타 학생 ${talkingstarStudents.length}명 추가됨`);

// 파일에 저장
fs.writeFileSync(studentsPath, JSON.stringify(studentsData, null, 2), 'utf8');

console.log(`총 ${studentsData.length}명의 학생 데이터가 students.json에 저장되었습니다.`);
console.log('- 기존 학생: 67명');
console.log('- 학원 1-9: 900명 (각 학원 100명씩)');
console.log('- 토킹스타 추가: 100명');
console.log('파일 위치:', studentsPath);