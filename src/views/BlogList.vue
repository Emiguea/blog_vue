<template>
  <div class="blog-container">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">博客列表</h2>
        <router-link to="/blogs/new" class="btn btn-primary">新建博客</router-link>
      </div>

      <div v-if="blogs.length > 0" class="blog-list">
        <div v-for="blog in blogs" :key="blog.id" class="blog-item">
          <h3 class="blog-title">{{ blog.title }}</h3>
          <div class="blog-meta">
            <span>分类: {{ blog.category }}</span>
            <span>创建时间: {{ blog.createdAt }}</span>
            <span>浏览: {{ blog.views }}</span>
            <span>点赞: {{ blog.likes }}</span>
            <span :class="['status', blog.status === 'published' ? 'status-published' : 'status-draft']">
              {{ blog.status === 'published' ? '已发布' : '草稿' }}
            </span>
          </div>
          <p class="blog-excerpt">{{ blog.excerpt }}</p>
          <div class="blog-actions">
            <router-link :to="`/blogs/${blog.id}/edit`" class="btn btn-primary">编辑</router-link>
            <button v-if="blog.status === 'draft'" class="btn btn-success" @click="publishBlog(blog.id)">发布</button>
            <button class="btn btn-danger" @click="confirmDelete(blog)">删除</button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <p>暂无博客</p>
        <router-link to="/blogs/new" class="btn btn-primary">创建第一篇博客</router-link>
      </div>
    </div>

    <div v-if="toast.show" :class="['toast', toast.type === 'success' ? 'toast-success' : 'toast-error']">
      {{ toast.message }}
    </div>

    <div v-if="showDeleteModal" class="modal-overlay" @click="closeDeleteModal">
      <div class="modal" @click.stop>
        <h3>确认删除</h3>
        <p>确定要删除博客「{{ blogToDelete?.title }}」吗？此操作不可撤销。</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" @click="closeDeleteModal">取消</button>
          <button class="btn btn-danger" @click="deleteBlog">确认删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getBlogs, deleteBlog, publishBlog as publishBlogService } from '../data/mockData'

const blogs = ref([])
const router = useRouter()
const showDeleteModal = ref(false)
const blogToDelete = ref(null)

const toast = reactive({
  show: false,
  message: '',
  type: 'success'
})

const loadBlogs = async () => {
  const data = await getBlogs()
  blogs.value = data
}

const showToast = (message, type = 'success') => {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => {
    toast.show = false
  }, 3000)
}

const confirmDelete = (blog) => {
  blogToDelete.value = blog
  showDeleteModal.value = true
}

const closeDeleteModal = () => {
  showDeleteModal.value = false
  blogToDelete.value = null
}

const deleteBlog = async () => {
  if (blogToDelete.value) {
    const result = await deleteBlog(blogToDelete.value.id)
    if (result.success) {
      showToast('博客删除成功')
      closeDeleteModal()
      loadBlogs()
    }
  }
}

const publishBlog = async (id) => {
  const result = await publishBlogService(id)
  if (result.success) {
    showToast('博客发布成功')
    loadBlogs()
  }
}

onMounted(() => {
  loadBlogs()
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
</style>
