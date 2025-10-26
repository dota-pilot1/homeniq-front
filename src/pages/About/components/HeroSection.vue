<template>
  <section class="hero-section">
    <div class="hero-container">
      <!-- 왼쪽: 텍스트 영역 -->
      <div class="hero-text">
        <h1 class="hero-title">
          홈 IoT 제어
        </h1>
        <p class="hero-description">
          홈패드와 연결된 홈닉 앱으로<br>
          24시간 어디서나 가능한<br>
          <strong>삶의 공간 컨트롤</strong>
        </p>
        <p class="hero-sub">
          우리집 조명, 에어컨 등 집안의 기기를 스마트하게 제어하고<br>
          차량관리까지 일상의 편리함을 누려보세요
        </p>
      </div>

      <!-- 오른쪽: 모바일 목업 -->
      <div class="hero-mockup">
        <div class="phone-frame">
          <div class="phone-screen">
            <div class="app-preview">
              <div class="status-bar">9:41</div>
              <div class="app-header">홈 그라운드</div>
              <div class="iot-grid">
                <div class="iot-card">💡<br><span>조명</span></div>
                <div class="iot-card">❄️<br><span>에어컨</span></div>
                <div class="iot-card">🏠<br><span>온도</span></div>
                <div class="iot-card">🚗<br><span>차량</span></div>
              </div>
              <div class="temperature-card">
                <div class="temp-icon">💡</div>
                <div class="temp-value">26°C</div>
                <div class="temp-label">거실</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 네비게이션 화살표 -->
      <button class="nav-arrow prev" @click="$emit('prev')">←</button>
      <button class="nav-arrow next" @click="$emit('next')">→</button>
    </div>
  </section>
</template>

<script setup lang="ts">
// 이벤트 emit 정의
defineEmits(['prev', 'next']);
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
}

:global(.dark) .hero-section {
  background: #0f0f0f;
}

.hero-container {
  max-width: 1400px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
}

/* 왼쪽 텍스트 영역 */
.hero-text {
  animation: fadeInLeft 0.8s ease-out;
}

.hero-title {
  font-size: 5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 2rem;
  color: #000;
}

:global(.dark) .hero-title {
  color: #fff;
}

.hero-description {
  font-size: 1.8rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  color: #333;
}

:global(.dark) .hero-description {
  color: #e5e5e5;
}

.hero-description strong {
  font-weight: 700;
}

.hero-sub {
  font-size: 1rem;
  line-height: 1.8;
  color: #666;
}

:global(.dark) .hero-sub {
  color: #999;
}

/* 오른쪽 모바일 목업 */
.hero-mockup {
  display: flex;
  justify-content: center;
  align-items: center;
  animation: fadeInRight 0.8s ease-out;
}

.phone-frame {
  width: 320px;
  height: 650px;
  background: #1a1a1a;
  border-radius: 40px;
  padding: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
}

.phone-frame::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 25px;
  background: #1a1a1a;
  border-radius: 0 0 20px 20px;
  z-index: 10;
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%);
  border-radius: 32px;
  overflow: hidden;
}

.app-preview {
  width: 100%;
  height: 100%;
  padding: 3rem 1.5rem 1.5rem;
}

.status-bar {
  text-align: center;
  font-size: 0.875rem;
  color: #333;
  margin-bottom: 1.5rem;
  font-weight: 500;
}

.app-header {
  font-size: 1.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 2rem;
}

.iot-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.iot-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  font-size: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.iot-card span {
  display: block;
  font-size: 0.875rem;
  color: #666;
  margin-top: 0.5rem;
}

.temperature-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 2rem;
  color: white;
  text-align: center;
}

.temp-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.temp-value {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.temp-label {
  font-size: 1rem;
  opacity: 0.9;
}

/* 네비게이션 화살표 */
.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(0, 0, 0, 0.05);
  border: none;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;
  color: #333;
}

:global(.dark) .nav-arrow {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}

.nav-arrow:hover {
  background: rgba(0, 0, 0, 0.1);
  transform: translateY(-50%) scale(1.1);
}

:global(.dark) .nav-arrow:hover {
  background: rgba(255, 255, 255, 0.1);
}

.nav-arrow.prev {
  left: -80px;
}

.nav-arrow.next {
  right: -80px;
}

/* 애니메이션 */
@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 반응형 */
@media (max-width: 1024px) {
  .hero-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-text {
    text-align: center;
  }

  .hero-title {
    font-size: 3.5rem;
  }

  .nav-arrow {
    display: none;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.3rem;
  }

  .phone-frame {
    width: 280px;
    height: 570px;
  }
}
</style>
