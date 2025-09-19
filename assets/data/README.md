# 데이터 처리 프로젝트

이 프로젝트는 다양한 JSON 데이터 파일들을 처리하고 관리하는 도구들을 포함합니다.

## 파일 구조

### 데이터 파일
- `data_1_1.json` ~ `data_1_4.json`: 주제별 데이터 파일들
- `data_subject_1.json` ~ `data_subject_3.json`: 과목별 데이터 파일들
- `students.json`: 학생 정보 데이터
- `data_911.json`, `data_911-2.json`: 특별 데이터 파일들

### 스크립트 파일
- `keep_first_100.py`: 첫 100개 항목만 유지하는 스크립트
- `add_sequence_numbers.py`: 시퀀스 번호를 추가하는 스크립트
- `extract_first_100.py`: 첫 100개 항목을 추출하는 스크립트
- `fix_json.py`: JSON 파일을 수정하는 스크립트

### 기타 파일
- `all_ids.txt`, `temp_ids.txt`: ID 목록 파일들

## 사용법

각 Python 스크립트는 특정 데이터 처리 작업을 수행합니다:

```bash
# 첫 100개 항목만 유지
python keep_first_100.py

# 시퀀스 번호 추가
python add_sequence_numbers.py

# 첫 100개 항목 추출
python extract_first_100.py

# JSON 파일 수정
python fix_json.py
```

## 주의사항

- 대용량 JSON 파일들이 포함되어 있으므로 Git LFS 사용을 고려하세요
- 백업 파일들(`*_backup.json`)은 필요에 따라 제거할 수 있습니다
- 임시 파일들(`*_temp.*`)은 처리 후 정리하는 것을 권장합니다
