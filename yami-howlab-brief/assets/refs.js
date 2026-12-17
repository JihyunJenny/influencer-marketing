// 기존 YAMI 영상 레퍼런스 (두 브리프 공통)
// 이미지를 영상으로 바꾸려면 data-src 값만 .mp4 경로로 바꾸면 됩니다.
// 예) data-src="/images/ref-a1.png"  ->  data-src="/videos/ref-a1.mp4"
var REFS = {
  'ref-a': `<h3>레퍼런스 A에서 참고할 부분</h3>
  <ol class="refs">
    <li><span class="no">A-1</span><div class="media" data-src="/images/ref-a1.png"></div><span class="desc">사용한 레시피의 키 제품 중 야미에서 구매한 제품을 보여주고 야미의 PDP(제품 이미지와 제목, 가격) 사진을 영상 초반에 보여줌</span></li>
    <li><span class="no">A-2</span><div class="media" data-src="/images/ref-a2.png"></div><span class="desc">영상 시작 시 이미 만들어진 음식과 야미에서 구매한 키 제품을 같이 보여주고 시작함</span></li>
    <li><span class="no">A-3</span><div class="media" data-src="/images/ref-a3.png"></div><span class="desc">본격적으로 레시피를 보여주기 전 키 제품인 동원 참치를 짧게 강조하고 시작</span></li>
    <li><span class="no">A-4</span><div class="media" data-src="/images/ref-a4.png"></div><span class="desc">실제 화면에 야미 앱을 켜고 UI를 보여주는 장면이 마지막에 피처되어, 어디서 구매했는지와 야미가 어떤 사이트인지 짧게 홍보함</span></li>
    <li><span class="no">A-5</span><div class="media" data-src="/images/ref-a5.png"></div><span class="desc">그 외에 야미 앱 카테고리 탭을 하나씩 클릭하면서 야미가 어떤 카테고리를 판매하는 사이트인지 브랜딩함</span></li>
    <li><span class="no">A-6</span><div class="media" data-src="/images/ref-a6.png"></div><span class="desc">마지막에 실제 $10 쿠폰 코드를 입력하는 장면을 연출함. 실제 결제 전 장바구니에 담고 쿠폰 편집 탭에 쿠폰을 입력하는 장면 연출 가능</span></li>
  </ol>`,
  'ref-b': `<h3>레퍼런스 B에서 참고할 부분</h3>
  <ol class="refs">
    <li><span class="no">B-1</span><div class="media" data-src="/images/ref-b1.png"></div><span class="desc">영상 초반 야미 앱을 사용해서 히어로 제품을 주문한 것을 먼저 보여줌</span></li>
    <li><span class="no">B-2</span><div class="media" data-src="/images/ref-b2.png"></div><span class="desc">마지막에 야미 앱을 이용해서 실제 주문하는 모습을 연출함</span></li>
    <li><span class="no">B-3</span><div class="media" data-src="/images/ref-b3.png"></div><span class="desc">키 제품을 실제로 야미 앱에서 검색하는 장면을 연출함</span></li>
    <li><span class="no">B-4</span><div class="media" data-src="/images/ref-b4-1.png /images/ref-b4-2.png"></div><span class="desc">그 외 다른 카테고리도 저렴하게 구매할 수 있다는 것을 강조함</span></li>
    <li><span class="no">B-5</span><div class="media" data-src="/images/ref-b5.png"></div><span class="desc">마지막 $10 쿠폰으로 마무리</span></li>
  </ol>`
};

document.querySelectorAll('[data-include]').forEach(function (slot) {
  slot.innerHTML = REFS[slot.getAttribute('data-include')] || '';
});

document.querySelectorAll('.media[data-src]').forEach(function (box) {
  var label = box.parentElement.querySelector('.no');
  box.getAttribute('data-src').trim().split(/\s+/).forEach(function (src) {
    var el;
    if (/\.(mp4|webm|mov)$/i.test(src)) {
      el = document.createElement('video');
      el.src = src; el.controls = true; el.muted = true; el.loop = true; el.playsInline = true; el.preload = 'metadata';
    } else {
      el = document.createElement('img');
      el.src = src; el.loading = 'lazy'; el.alt = '레퍼런스 ' + (label ? label.textContent : '');
    }
    box.appendChild(el);
  });
});

var lb = document.createElement('div');
lb.className = 'lightbox'; lb.innerHTML = '<img alt="">';
document.body.appendChild(lb);
document.addEventListener('click', function (e) {
  if (e.target.matches('.media img')) { lb.querySelector('img').src = e.target.src; lb.classList.add('open'); }
  else if (e.target.closest('.lightbox')) { lb.classList.remove('open'); }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
