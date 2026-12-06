/* ============================================
   ZHIWU TECHNOLOGY — 交互脚本
   - 导航滚动状态与高亮
   - 移动端菜单
   - 滚动进入动画
   ============================================ */
(function () {
  'use strict';

  var header = document.getElementById('siteHeader');
  var nav = document.getElementById('mainNav');
  var toggle = document.getElementById('menuToggle');
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));

  /* ---------- 导航滚动状态 ---------- */
  function updateHeader() {
    var scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);

    var probe = window.scrollY + window.innerHeight * 0.32;
    var currentId = '';
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var section = document.getElementById(id);
      if (section && section.offsetTop <= probe) currentId = id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------- 移动端菜单 ---------- */
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 滚动出现动画 ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(function (el, index) {
      el.style.transitionDelay = (index % 4) * 70 + 'ms';
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Hero 视差 ---------- */
  var heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.matchMedia('(min-width: 861px)').matches) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = 'scale(1.04) translate3d(0,' + (y * 0.14) + 'px,0)';
      }
    }, { passive: true });
  }
})();
