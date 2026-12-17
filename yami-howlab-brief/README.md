# YAMI x 하우랩 광고 영상 제작 브리프

브리프마다 주소가 따로 있는 정적 사이트입니다. 빌드 과정이 없어서 Vercel에 그대로 올리면 됩니다.

## 주소

| 페이지 | 경로 |
| --- | --- |
| 브리프 목록 | `/` |
| '젤리얼먹' 브리프 | `/jelly` |
| 참치 레시피 브리프 | `/tuna` |

## 구조

```
index.html          브리프 목록
jelly/index.html    젤리얼먹 브리프
tuna/index.html     참치 레시피 브리프
assets/brief.css    공통 스타일
assets/refs.js      기존 YAMI 영상 레퍼런스 A·B (두 브리프 공통)
images/             레퍼런스 캡처 12장
vercel.json         /jelly, /tuna 처럼 .html 없는 주소 사용
```

## Vercel 설정

- Framework Preset: Other
- Build Command / Output Directory: 비워두기
- Root Directory: 이 폴더

## 캡처 이미지를 영상으로 바꾸기

레퍼런스 A·B는 `assets/refs.js` 한 곳에만 있고 두 브리프가 같이 씁니다.

1. 영상을 `videos/` 폴더에 넣기 (예: `videos/ref-a1.mp4`, 10MB 이하 권장)
2. `assets/refs.js`에서 해당 항목의 `data-src="/images/ref-a1.png"`를 `data-src="/videos/ref-a1.mp4"`로 바꾸기

`.mp4`, `.webm`, `.mov`로 끝나면 자동으로 영상 플레이어로 표시됩니다.
