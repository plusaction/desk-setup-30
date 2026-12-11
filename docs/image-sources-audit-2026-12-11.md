# 상품 이미지 출처 전수 조사 — 2026-12-11 (2차: 출처 URL 보완)

대상: `plusaction.github.io` 아래 공개 큐레이션 10개 사이트, 상품 이미지 **500장**(사이트별 50장).
1차 조사(같은 날)에서 **출처 URL 기록이 없던 5개 사이트 250장**을 대상으로, 쿠팡 파트너스 상품검색에서 공식 쿠팡 CDN 이미지 URL을 다시 확인하고 보완했다.

검증 방법: 후보 URL의 CDN 이미지를 내려받아 **로컬 이미지와 픽셀 비교**(492×492로 정규화 후 채널별 평균절대차). 평균절대차 **3 미만이면 동일 이미지**로 판정했고, 실제 일치 건은 대부분 0.0(바이트 재인코딩만 다른 수준)이었다.

## 1. 결과 요약

| 구분 | 장수 | 상태 |
|---|---:|---|
| **출처 URL 기록 완료 + 로컬 이미지와 일치 확인** | **243장** | ✅ 확정 |
| └ 데스크셋업 프로젝트(`desk-setup-curation`) | 44/50 | 파트너스 검색으로 24장 신규 확보 |
| └ `beauty-health-30` | 50/50 | 기존 내려받기 기록으로 확인 |
| └ `season-home-30` | 49/50 | 1건은 다른 컷(아래 3절) |
| └ `living-appliance-30` | 50/50 | 기존 내려받기 기록으로 확인 |
| └ `home-cafe-30` | 50/50 | 기존 내려받기 기록으로 확인 |
| 출처 URL 미확인(사유 명시) | 7장 | ⚠️ 3절 참고 |
| **합계** | **250장** | 97.2% 확정 |

- 기록 위치: 사이트별 `work/records.jsonl` (한 줄 = `{id, image, sourceUrl, sourcePath, host, verifiedDiff, sourceRecord}`). 이미 기록이 있던 `japan-shorts-30`·`nextgen-beauty-30`·`car-gear-50`·`pet-premium-50`·`camping-gear-50`과 같은 방식이다.
- 미확인 7건은 `work/img-sources/records-unresolved.jsonl`에 사유와 함께 따로 남겼다.
- `work/` 아래 기록은 배포 스크립트가 복사하지 않으므로 라이브 페이지 동작·용량에는 영향이 없다(공개 HTML·이미지 변경 0건).

## 2. 사이트별 기록 현황

| 사이트 | 이미지 | 출처 URL 기록 | 492×492 | 600×600 | 판정 |
|---|---:|---:|---:|---:|---|
| `desk-setup-30` (`projects/desk-setup-curation`) | 50 | **44** | 24 | 20 | 대부분 확정, 6건 미확인 |
| `beauty-health-30` | 50 | **50** | 30 | 20 | 전량 확정 |
| `season-home-30` | 50 | **49** | 29 | 20 | 1건 다른 컷 |
| `living-appliance-30` | 50 | **50** | 30 | 20 | 전량 확정 |
| `home-cafe-30` | 50 | **50** | 50 | 0 | 전량 확정 |
| `japan-shorts-30` | 50 | 41 | 50 | 0 | 1차 조사 결과 유지(쿠팡 CDN) |
| `nextgen-beauty-30` | 30 | 30 | 50 | 0 | 1차 조사 결과 유지 |
| `car-gear-50` | 50 | 50 | 50 | 0 | 1차 조사 결과 유지 |
| `pet-premium-50` | 50 | 50 | 50 | 0 | 1차 조사 결과 유지 |
| `camping-gear-50` | 50 | 48 | 50 | 0 | 1차 조사 결과 유지 |

## 3. 미확인·예외 7건 (사유 명시)

| 사이트 | 상품 id | 사유 |
|---|---|---|
| desk | `odyssey-oled-g8` | 파트너스 상품검색에 34인치 G8(G85SD) 리스팅이 노출되지 않음(27·32인치 G8만 검색됨). 상품 PID 8412694665는 확인. |
| desk | `ugreen-revodok-max-213` | 리스팅(UGREEN Revodok Max 213)은 확인했으나 대표 이미지가 로컬 파일과 다른 사진(차이 34.8). 로컬 이미지는 다른 판매처·다른 컷으로 추정. |
| desk | `blackwidow-v4-pro` | 리스팅(레이저 BlackWidow V4 Pro Linear KR)은 확인했으나 검색 대표 이미지가 로컬과 다른 사진. |
| desk | `aeron-b` | 쿠팡 개별 상품 링크 없이 검색 링크만 등록된 상품(허먼밀러 뉴 에어론 B). |
| desk | `steelcase-leap-v2` | 쿠팡 미판매로 검색 링크만 등록된 상품. |
| desk | `flexispot-e7-pro` | 파트너스 상품검색에서 해당 모델 리스팅 확보 실패(PID 9291642773은 확인). |
| season | `smartcara-400pro` | `work/season/links.jsonl` 기록 URL의 이미지가 로컬 파일과 **다른 컷**(차이 21.8). 동일 제품(스마트카라 400Pro2)의 다른 사진임은 확인. |

### 이미 고친 것
- `season-home-30` `ecoplanet-cleanup`: 기록된 URL 호스트가 `thumbnail14.coupang.com`(도메인 오타)이라 이미지가 열리지 않던 건. `thumbnail14.coupangcdn.com`으로 확인한 결과 로컬 이미지와 일치(차이 0.33) → `work/season/links.jsonl`의 기록을 정정하고 `work/records.jsonl`에 확정 기록.

## 4. 호스트(도메인) 규칙 — 기록 해석 시 주의

- 쿠팡 이미지 CDN은 `thumbnail1~15`, `t1a~t5c.coupangcdn.com` 등 여러 호스트가 **같은 파일을 서빙하는 미러**다. 같은 `/thumbnails/remote/{크기}ex/{경로}`라면 호스트 번호가 달라도 동일 파일(바이트 동일)이다.
- 따라서 `sourceUrl`의 호스트 번호는 확인 시점의 것이고, **경로(`sourcePath`)가 자산 식별자**다.
- 크기 파라미터(`212x212ex`/`492x492ex`/`600x600ex`)를 바꾸면 쿠팡이 리사이즈해 준다. 기록은 로컬 파일 크기와 같은 파라미터로 통일했다(대부분 492×492, 데스크셋업 20장은 600×600).

## 5. 권리 관점 분류 (갱신)

| 분류 | 대상 | 판단 |
|---|---|---|
| A. 쿠팡 CDN 상품 썸네일(출처 확인) | 243장 | 상품 식별을 위한 제휴 큐레이션 용도. 이미지 권리는 판매자·브랜드에 있으며, 쿠팡 파트너스 활동 맥락에서 상품 소개용으로 사용 중. 권리자 요청 시 즉시 교체·삭제 필요. |
| B. 출처 미확인 | 7장 | **저작권·상업적 이용 허락 여부 불분명.** 파일 자체는 쿠팡 썸네일 규격(정방형 492/600)과 일치하나 원본 URL을 입증할 수 없다. |
| C. 제3자·제조사 이미지 | 0장(기록상) | 발견되지 않음. |

## 6. 남은 조치

1. B 분류 7장: 파트너스 상품 페이지에서 **상세 이미지 갤러리**까지 확인해 로컬 파일과 같은 컷을 찾거나, 같은 상품의 대표 이미지로 로컬 파일을 교체한 뒤 그 URL을 기록한다. `aeron-b`·`steelcase-leap-v2`는 쿠팡 미판매 상품이라 제조사·정품 판매처 이미지로 대체하고 출처를 함께 적는 편이 낫다.
2. 600×600 이미지 80장은 492×492로 통일하면 페이지 로딩과 카드 정렬이 일관된다(선택).
3. 권리 침해 신고 창구는 그대로 안내 중이다(`privacy.html` §9 이미지와 저작권, `contact.html` 권리 관련 문의).

## 7. 재현 방법

```bash
# 1) 사이트별 이미지 수·해상도
python3 - <<'PY'
from PIL import Image; import glob, collections
for s in ["desk-setup-curation","beauty-health-30","season-home-30","living-appliance-30","home-cafe-30"]:
    fs=[f for f in glob.glob(f"{s}/images/*.jpg")+glob.glob(f"{s}/images/products/*.jpg") if "og-cover" not in f]
    print(s, len(fs), collections.Counter(Image.open(f).size for f in fs))
PY

# 2) 기록 확인 (사이트별 work/records.jsonl)
for s in desk-setup-curation beauty-health-30 season-home-30 living-appliance-30 home-cafe-30; do
  echo "$s $(wc -l < $s/work/records.jsonl)"
done

# 3) 특정 상품 이미지가 기록 URL과 같은지 픽셀 비교
python3 /workspace/work/img-sources/chk.py desk-setup-curation <상품-id> <sourcePath>
```

작업 스크립트: `/workspace/work/img-sources/` (`verify.py` 1차 대조, `match.py` dHash+픽셀 대조, `chk.py` 단건 확인, `finalize.py` records.jsonl 생성, `PROGRESS.md` 진행 기록).
