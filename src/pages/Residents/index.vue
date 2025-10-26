<template>
  <div class="residents-page">
    <div class="page-header">
      <h1>주민 관리</h1>
      <div class="search-box">
        <input
          v-model="searchDong"
          type="text"
          placeholder="동"
          class="search-input"
        />
        <input
          v-model="searchHo"
          type="text"
          placeholder="호"
          class="search-input"
        />
        <button @click="searchByDongHo" class="search-btn">검색</button>
        <button @click="fetchResidents" class="refresh-btn">전체 보기</button>
      </div>
    </div>

    <div v-if="loading" class="loading">로딩 중...</div>

    <div v-else-if="residents.length === 0" class="empty">
      등록된 주민이 없습니다.
    </div>

    <div v-else class="residents-grid">
      <div
        v-for="resident in residents"
        :key="resident.id"
        class="resident-card"
      >
        <div class="card-header">
          <h3>{{ resident.name }}</h3>
          <span class="status" :class="resident.status">{{ resident.status }}</span>
        </div>

        <div class="card-body">
          <div class="info-row">
            <span class="label">동/호:</span>
            <span class="value">{{ resident.dong }}동 {{ resident.ho }}호</span>
          </div>
          <div class="info-row">
            <span class="label">전화번호:</span>
            <span class="value">{{ resident.phone || '-' }}</span>
          </div>
          <div class="info-row">
            <span class="label">입주일:</span>
            <span class="value">{{ formatDate(resident.moveInDate) }}</span>
          </div>
          <div class="info-row">
            <span class="label">가족 수:</span>
            <span class="value">{{ resident.familyCount || 0 }}명</span>
          </div>
          <div class="info-row">
            <span class="label">차량:</span>
            <span class="value">{{ resident.vehicleCount || 0 }}대</span>
          </div>
          <div v-if="resident.notes" class="info-row notes">
            <span class="label">비고:</span>
            <span class="value">{{ resident.notes }}</span>
          </div>
        </div>

        <div class="card-actions">
          <button @click="viewDetails(resident)" class="btn-detail">상세</button>
          <button @click="editResident(resident)" class="btn-edit">수정</button>
          <button @click="deleteResident(resident.id)" class="btn-delete">삭제</button>
        </div>
      </div>
    </div>

    <!-- 상세보기 모달 -->
    <div v-if="showDetailModal" class="modal-overlay" @click="closeDetailModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>주민 상세 정보</h2>
          <button @click="closeDetailModal" class="close-btn">✕</button>
        </div>
        <div class="modal-body">
          <div class="detail-row">
            <span class="detail-label">이름:</span>
            <span class="detail-value">{{ selectedResident.name }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">이메일:</span>
            <span class="detail-value">{{ selectedResident.email }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">동/호:</span>
            <span class="detail-value">{{ selectedResident.dong }}동 {{ selectedResident.ho }}호</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">전화번호:</span>
            <span class="detail-value">{{ selectedResident.phone || '-' }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">입주일:</span>
            <span class="detail-value">{{ formatDate(selectedResident.moveInDate) }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">가족 구성원:</span>
            <span class="detail-value">{{ selectedResident.familyCount || 0 }}명</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">차량 대수:</span>
            <span class="detail-value">{{ selectedResident.vehicleCount || 0 }}대</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">상태:</span>
            <span class="detail-value">{{ selectedResident.status }}</span>
          </div>
          <div v-if="selectedResident.notes" class="detail-row">
            <span class="detail-label">비고:</span>
            <span class="detail-value">{{ selectedResident.notes }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 수정 모달 -->
    <div v-if="showEditModal" class="modal-overlay" @click="closeEditModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h2>주민 정보 수정</h2>
          <button @click="closeEditModal" class="close-btn">✕</button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="updateResident">
            <div class="form-group">
              <label>이름</label>
              <input v-model="editForm.name" type="text" required />
            </div>
            <div class="form-group">
              <label>동</label>
              <input v-model="editForm.dong" type="text" />
            </div>
            <div class="form-group">
              <label>호</label>
              <input v-model="editForm.ho" type="text" />
            </div>
            <div class="form-group">
              <label>전화번호</label>
              <input v-model="editForm.phone" type="text" />
            </div>
            <div class="form-group">
              <label>입주일</label>
              <input v-model="editForm.moveInDate" type="date" />
            </div>
            <div class="form-group">
              <label>가족 구성원 수</label>
              <input v-model.number="editForm.familyCount" type="number" />
            </div>
            <div class="form-group">
              <label>차량 대수</label>
              <input v-model.number="editForm.vehicleCount" type="number" />
            </div>
            <div class="form-group">
              <label>상태</label>
              <select v-model="editForm.status">
                <option value="ACTIVE">ACTIVE</option>
                <option value="MOVED_OUT">MOVED_OUT</option>
              </select>
            </div>
            <div class="form-group">
              <label>비고</label>
              <textarea v-model="editForm.notes" rows="3"></textarea>
            </div>
            <div class="form-actions">
              <button type="button" @click="closeEditModal" class="btn-cancel">취소</button>
              <button type="submit" class="btn-submit">저장</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const residents = ref([]);
const loading = ref(false);
const searchDong = ref('');
const searchHo = ref('');

const showDetailModal = ref(false);
const showEditModal = ref(false);
const selectedResident = ref({});
const editForm = ref({});

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';

const fetchResidents = async () => {
  loading.value = true;
  try {
    const response = await axios.get(`${API_URL}/api/residents`);
    residents.value = response.data;
  } catch (error) {
    console.error('주민 목록 조회 실패:', error);
    alert('주민 목록을 불러오는데 실패했습니다.');
  } finally {
    loading.value = false;
  }
};

const searchByDongHo = async () => {
  if (!searchDong.value || !searchHo.value) {
    alert('동과 호를 모두 입력해주세요.');
    return;
  }

  loading.value = true;
  try {
    const response = await axios.get(`${API_URL}/api/residents/search`, {
      params: {
        dong: searchDong.value,
        ho: searchHo.value
      }
    });
    residents.value = [response.data];
  } catch (error) {
    console.error('주민 검색 실패:', error);
    if (error.response?.status === 404) {
      alert('해당 동/호에 등록된 주민이 없습니다.');
      residents.value = [];
    } else {
      alert('주민 검색에 실패했습니다.');
    }
  } finally {
    loading.value = false;
  }
};

const viewDetails = (resident) => {
  selectedResident.value = resident;
  showDetailModal.value = true;
};

const closeDetailModal = () => {
  showDetailModal.value = false;
  selectedResident.value = {};
};

const editResident = (resident) => {
  editForm.value = { ...resident };
  showEditModal.value = true;
};

const closeEditModal = () => {
  showEditModal.value = false;
  editForm.value = {};
};

const updateResident = async () => {
  try {
    const response = await axios.put(
      `${API_URL}/api/residents/${editForm.value.id}`,
      editForm.value
    );

    if (response.data.success) {
      alert('주민 정보가 수정되었습니다.');
      closeEditModal();
      fetchResidents();
    }
  } catch (error) {
    console.error('주민 정보 수정 실패:', error);
    alert('주민 정보 수정에 실패했습니다.');
  }
};

const deleteResident = async (id) => {
  if (!confirm('정말 삭제하시겠습니까?')) {
    return;
  }

  try {
    const response = await axios.delete(`${API_URL}/api/residents/${id}`);

    if (response.data.success) {
      alert('주민 정보가 삭제되었습니다.');
      fetchResidents();
    }
  } catch (error) {
    console.error('주민 삭제 실패:', error);
    alert('주민 삭제에 실패했습니다.');
  }
};

const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('ko-KR');
};

onMounted(() => {
  fetchResidents();
});
</script>

<style scoped>
.residents-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-header h1 {
  font-size: 2rem;
  color: #2c3e50;
  margin: 0;
}

.search-box {
  display: flex;
  gap: 0.5rem;
}

.search-input {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  width: 100px;
}

.search-btn, .refresh-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.search-btn {
  background-color: #42b883;
  color: white;
}

.search-btn:hover {
  background-color: #35a372;
}

.refresh-btn {
  background-color: #6c757d;
  color: white;
}

.refresh-btn:hover {
  background-color: #5a6268;
}

.loading, .empty {
  text-align: center;
  padding: 3rem;
  color: #718096;
  font-size: 1.2rem;
}

.residents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.resident-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  transition: transform 0.3s, box-shadow 0.3s;
}

.resident-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
}

.card-header h3 {
  margin: 0;
  font-size: 1.3rem;
  color: #2c3e50;
}

.status {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status.ACTIVE {
  background-color: #d4edda;
  color: #155724;
}

.status.MOVED_OUT {
  background-color: #f8d7da;
  color: #721c24;
}

.card-body {
  margin-bottom: 1rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row .label {
  font-weight: 600;
  color: #718096;
}

.info-row .value {
  color: #2c3e50;
}

.info-row.notes {
  flex-direction: column;
  gap: 0.5rem;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.card-actions button {
  flex: 1;
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-detail {
  background-color: #3498db;
  color: white;
}

.btn-detail:hover {
  background-color: #2980b9;
}

.btn-edit {
  background-color: #42b883;
  color: white;
}

.btn-edit:hover {
  background-color: #35a372;
}

.btn-delete {
  background-color: #e74c3c;
  color: white;
}

.btn-delete:hover {
  background-color: #c0392b;
}

/* 모달 스타일 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e5e5;
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: #2c3e50;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #718096;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #2c3e50;
}

.modal-body {
  padding: 1.5rem;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-label {
  font-weight: 600;
  color: #718096;
  min-width: 120px;
}

.detail-value {
  color: #2c3e50;
  text-align: right;
}

/* 폼 스타일 */
.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  box-sizing: border-box;
}

.form-group textarea {
  resize: vertical;
  font-family: inherit;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.form-actions button {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
}

.btn-cancel:hover {
  background-color: #5a6268;
}

.btn-submit {
  background-color: #42b883;
  color: white;
}

.btn-submit:hover {
  background-color: #35a372;
}

/* 다크 모드 */
:global(.dark) .residents-page {
  color: #e5e5e5;
}

:global(.dark) .page-header h1 {
  color: #e5e5e5;
}

:global(.dark) .resident-card {
  background: #1a1a1a;
  border: 1px solid #333;
}

:global(.dark) .card-header {
  border-color: #333;
}

:global(.dark) .card-header h3 {
  color: #e5e5e5;
}

:global(.dark) .info-row {
  border-color: #333;
}

:global(.dark) .info-row .label {
  color: #a0aec0;
}

:global(.dark) .info-row .value {
  color: #e5e5e5;
}

:global(.dark) .search-input {
  background: #1a1a1a;
  border-color: #333;
  color: #e5e5e5;
}

:global(.dark) .modal-content {
  background: #1a1a1a;
  border: 1px solid #333;
}

:global(.dark) .modal-header {
  border-color: #333;
}

:global(.dark) .modal-header h2 {
  color: #e5e5e5;
}

:global(.dark) .detail-row {
  border-color: #333;
}

:global(.dark) .detail-label {
  color: #a0aec0;
}

:global(.dark) .detail-value {
  color: #e5e5e5;
}

:global(.dark) .form-group label {
  color: #e5e5e5;
}

:global(.dark) .form-group input,
:global(.dark) .form-group select,
:global(.dark) .form-group textarea {
  background: #0f0f0f;
  border-color: #333;
  color: #e5e5e5;
}
</style>
