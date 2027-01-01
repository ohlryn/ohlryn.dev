# ohlryn.dev

올린 홈과 글을 담은 사이트입니다. [Hugo](https://gohugo.io/) 0.174.0으로 짓습니다.

```sh
hugo server -D     # 초안까지 보면서 고치기
hugo --panicOnWarning --cleanDestinationDir   # public/에 올릴 사이트 짓기
```

## 글 더하기

`content/posts/` 아래에 폴더를 하나 만들고 `index.ko.md`와 `index.en.md`, 계산 코드를 넣습니다. 홈의 목록과 RSS에는 저절로 나옵니다.

```yaml
---
title: 제목
slug: 주소에-쓸-이름
date: 2027-01-01
description: 목록과 RSS에 나오는 한두 문장
draft: true
---
```

- `draft: true`이거나 날짜가 아직 오지 않은 글은 나가지 않습니다. 날짜는 한국 시각입니다.
- `featured: true`인 글이 홈에서 크게 보입니다. 여럿이면 가장 새 글입니다.
- 카드 그림은 `layouts/_partials/covers/이름.html`로 만들고 글에 `cover: 이름`을 적습니다. 없으면 글만 나옵니다.

## 첫 글의 숫자와 그림

```sh
uv run content/posts/ten-years/holding.py    # 글에 나온 숫자
uv run content/posts/ten-years/figures.py    # 글과 홈 첫 화면의 그림 자료
```

## 로고와 글꼴

- 로고는 `layouts/_partials/logo.html` 한 파일입니다. 바꾸면 홈, 글, 바닥, 탭 아이콘이 함께 바뀝니다.
- 글꼴은 `static/fonts/`에 있습니다. LINE Seed KR과 Wanted Sans이고 둘 다 SIL Open Font License 1.1입니다.

## push 전 검사

비공개 이름과 비밀값이 섞였는지 봅니다. 검사 코드는 [엔진 저장소](https://github.com/ohlryn/ohlryn)의 `d843aeb`에서 그대로 가져왔고, 설정도 [그 설명](https://github.com/ohlryn/ohlryn/blob/main/docs/public-boundary.ko.md)과 같습니다. 이름 목록은 이 저장소에 두지 않습니다.

```sh
git config --local core.hooksPath .githooks
python3 scripts/check_public_boundary.py --tree HEAD
```

GitHub Actions는 전체 Git 이력을 gitleaks로 검사하고 README와 같은 명령으로 사이트를 짓습니다. 검사를 통과한 `main` 빌드는 GitHub Pages에 배포됩니다. 비공개 이름 검사는 push하는 컴퓨터에서 Git 훅으로 실행합니다.
