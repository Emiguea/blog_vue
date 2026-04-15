<template>
  <div class="blog-edit-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">{{ isEdit ? '编辑博客' : '新建博客' }}</h2>
        <router-link to="/blogs" class="btn btn-secondary">返回列表</router-link>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label class="form-label">标题 *</label>
          <input v-model="form.title" type="text" class="form-input" placeholder="请输入博客标题" required />
        </div>

        <div class="form-group">
          <label class="form-label">分类 *</label>
          <select v-model="form.category" class="form-select" required>
            <option value="">请选择分类</option>
            <option value="前端开发">前端开发</option>
            <option value="后端开发">后端开发</option>
            <option value="JavaScript">JavaScript</option>
            <option value="CSS">CSS</option>
            <option value="Vue">Vue</option>
            <option value="其他">其他</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">标签（用逗号分隔）</label>
          <input v-model="tagsInput" type="text" class="form-input" placeholder="请输入标签，多个标签用逗号分隔" />
        </div>

        <div class="form-group">
          <label class="form-label">内容 *</label>
          <textarea v-model="form.content" class="form-textarea" placeholder="请输入博客内容" required></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">状态</label>
          <select v-model="form.status" class="form-select">
            <option value="draft">草稿</option>
            <option value="published">发布</option>
          </select>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">
            {{ isEdit ? '保存修改' : '创建博客' }}
          </button>
          <button v-if="!isEdit" type="button" class="btn btn-success" @click="saveAsDraft">
            保存为草稿
          </button>
          <router-link to="/blogs" class="btn btn-secondary">取消</router-link>
        </div>
      </form>
    </div>

    <div v-if="toast.show" :class="['toast', toast.type === 'success' ? 'toast-success' : 'toast-error']">
      {{ toast.message }}
    </div>

    <div v-if="showSendModal" class="modal-overlay" @click="closeSendModal">
      <div class="modal" @click.stop>
        <h3>发送博客信息</h3>
        <p>确定要发送博客「{{ blogToSend?.title }}」的信息吗？</p>
        <div class="send-info" v-if="sendResult">
          <h4>发送结果：</h4>
          <pre>{{ sendResult }}</pre>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" @click="closeSendModal">关闭</button>
          <button class="btn btn-primary" @click="sendBlogInfo" v-if="!sendResult">确认发送</button>
        </div>
      </div>
    </div>

    <div v-if="showViewModal" class="modal-overlay view-modal" @click="closeViewModal">
      <div class="modal large-modal" @click.stop>
        <div class="modal-header">
          <h3>{{ viewBlog?.title }}</h3>
          <button class="btn btn-secondary" @click="closeViewModal">关闭</button>
        </div>
        <div class="view-meta">
          <span>分类: {{ viewBlog?.category }}</span>
          <span>状态: {{ viewBlog?.status === 'published' ? '已发布' : '草稿' }}</span>
          <span>创建时间: {{ viewBlog?.createdAt }}</span>
        </div>
        <div class="view-tags" v-if="viewBlog?.tags?.length">
          <span v-for="tag in viewBlog.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
        <div class="view-content">
          {{ viewBlog?.content }}
        </div>
        <div class="view-actions">
          <button class="btn btn-primary" @click="openSendModal">发送博客信息</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter, routerLink } from 'vue-router'
import { getBlogById, createBlog, updateBlog } from '../data/mockData'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)
const tagsInput = ref('')
const blogToSend = ref(null)
const showSendModal = ref(false)
const showViewModal = ref(false)
const viewBlog = ref(null)
const sendResult = ref(null)

const form = reactive({
  title: '',
  category: '',
  content: '',
  status: 'draft',
  tags: []
})

const toast = reactive({
  show: false,
  message: '',
  type: 'success'
})

watch(tagsInput, (newVal) => {
  form.tags = newVal.split(',').map(tag => tag.trim()).filter(tag => tag)
})

const showToast = (message, type = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

const loadBlog = async () => {
  if (isEdit.value) {
    const blog = await getBlogById(route.params.id)
    if (blog) {
      Object.assign(form, blog)
      tagsInput.value = blog.tags.join(', ')
    }
  }
}

const handleSubmit = async () => {
  if (!form.title || !form.category || !form.content) {
    showToast('请填写必填字段', 'error')
    return
  }

  let result
  if (isEdit.value) {
    result = await updateBlog(route.params.id, form)
  } else {
    result = await createBlog(form)
  }

  if (result.success) {
    showToast(isEdit.value ? '博客更新成功' : '博客创建成功')
    viewBlog.value = result.data
    showViewModal.value = true
  } else {
    showToast(result.message || '操作失败', 'error')
  }
}

const saveAsDraft = async () => {
  if (!form.title) {
    showToast('请填写博客标题', 'error')
    return
  }

  form.status = 'draft'
  const result = await createBlog(form)
  if (result.success) {
    showToast('草稿保存成功')
    viewBlog.value = result.data
    showViewModal.value = true
  } else {
    showToast(result.message || '保存失败', 'error')
  }
}

const openSendModal = () => {
  blogToSend.value = viewBlog.value
  showSendModal.value = true
  showViewModal.value = false
  sendResult.value = null
}

const closeSendModal = () => {
  showSendModal.value = false
  blogToSend.value = null
  sendResult.value = null
}

const closeViewModal = () => {
  showViewModal.value = false
  viewBlog.value = null
}

const sendBlogInfo = async () => {
  if (!blogToSend.value) return

  const sendData = {
    id: blogToSend.value.id,
    title: blogToSend.value.title,
    category: blogToSend.value.category,
    tags: blogToSend.value.tags,
    status: blogToSend.value.status,
    sendTime: new Date().toISOString()
  }

  await new Promise(resolve => setTimeout(resolve, 1000))

  sendResult.value = JSON.stringify({
    success: true,
    message: '博客信息发送成功（模拟）',
    data: sendData
  }, null, 2)

  showToast('博客信息发送成功')
}

onMounted(() => {
  loadBlog()
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.modal h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.modal p {
  margin-bottom: 1.5rem;
  color: #666;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

.send-info {
  background: #f8f9fa;
  border-radius: 4px;
  padding: 1rem;
  margin-bottom: 1rem;
}

.send-info h4 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.send-info pre {
  white-space: pre-wrap;
  word-break: break-all;
  font-size: 0.875rem;
  color: #333;
}

.large-modal {
  max-width: 800px;
  max-height: 90vh;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin-bottom: 0;
}

.view-meta {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 1rem;
  color: #666;
  font-size: 0.875rem;
}

.view-tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
}

.view-content {
  line-height: 1.8;
  color: #333;
  margin-bottom: 1.5rem;
  white-space: pre-wrap;
}

.view-actions {
  display: flex;
  justify-content: flex-end;
}
</style>
