<template>
  <div class="profile-container">
    <div v-if="isEditing" class="card">
      <div class="card-header">
        <h2 class="card-title">编辑个人信息</h2>
      </div>
      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label class="form-label">用户名</label>
          <input v-model="form.username" type="text" class="form-input" readonly />
        </div>
        <div class="form-group">
          <label class="form-label">昵称</label>
          <input v-model="form.nickname" type="text" class="form-input" placeholder="请输入昵称" />
        </div>
        <div class="form-group">
          <label class="form-label">邮箱</label>
          <input v-model="form.email" type="email" class="form-input" placeholder="请输入邮箱" />
        </div>
        <div class="form-group">
          <label class="form-label">个人简介</label>
          <textarea v-model="form.bio" class="form-textarea" placeholder="请输入个人简介"></textarea>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">保存</button>
          <button type="button" class="btn btn-secondary" @click="cancelEdit">取消</button>
        </div>
      </form>
    </div>

    <div v-else class="card">
      <div class="card-header">
        <h2 class="card-title">个人信息</h2>
        <button class="btn btn-primary" @click="startEdit">编辑</button>
      </div>
      <div class="profile-info">
        <div class="avatar-placeholder">
          {{ profile.nickname ? profile.nickname.charAt(0).toUpperCase() : 'U' }}
        </div>
        <div class="profile-details">
          <div class="profile-item">
            <label>用户名</label>
            <p>{{ profile.username }}</p>
          </div>
          <div class="profile-item">
            <label>昵称</label>
            <p>{{ profile.nickname || '未设置' }}</p>
          </div>
          <div class="profile-item">
            <label>邮箱</label>
            <p>{{ profile.email || '未设置' }}</p>
          </div>
          <div class="profile-item">
            <label>个人简介</label>
            <p>{{ profile.bio || '这个人很懒，什么都没写' }}</p>
          </div>
          <div class="profile-item">
            <label>注册时间</label>
            <p>{{ profile.createdAt }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="toast.show" :class="['toast', toast.type === 'success' ? 'toast-success' : 'toast-error']">
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getProfile, updateProfile } from '../data/mockData'

const profile = ref({})
const isEditing = ref(false)
const form = reactive({
  username: '',
  nickname: '',
  email: '',
  bio: ''
})

const toast = reactive({
  show: false,
  message: '',
  type: 'success'
})

const loadProfile = async () => {
  const data = await getProfile()
  profile.value = data
  Object.assign(form, data)
}

const startEdit = () => {
  isEditing.value = true
}

const cancelEdit = () => {
  isEditing.value = false
  Object.assign(form, profile.value)
}

const showToast = (message, type = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

const handleSubmit = async () => {
  const result = await updateProfile(form)
  if (result.success) {
    profile.value = result.data
    isEditing.value = false
    showToast('个人信息更新成功')
  }
}

onMounted(() => {
  loadProfile()
})
</script>
