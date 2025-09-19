const fs = require('fs');

// data_1_1.json 파일 읽기
const filePath = 'assets/data/data_1_1.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

// 각 points 객체에서 icon_5와 icon_6 필드 제거
data.forEach(item => {
    if (item.points) {
        item.points.forEach(point => {
            // icon_5와 icon_6으로 끝나는 모든 키 제거
            Object.keys(point).forEach(key => {
                if (key.includes('icon_5') || key.includes('icon_6')) {
                    delete point[key];
                }
            });
        });
    }
});

// 파일 다시 쓰기
fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');

console.log('icon_5와 icon_6 필드가 완전히 제거되었습니다.'); 