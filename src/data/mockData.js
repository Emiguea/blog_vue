export let profile = {
  id: 1,
  username: 'admin',
  nickname: '管理员',
  email: 'admin@example.com',
  avatar: '',
  bio: '热爱技术，喜欢分享',
  createdAt: '2024-01-01'
}

export let blogs = [
  {
    id: 1,
    title: 'Vue3入门指南',
    content: 'Vue3是一个渐进式JavaScript框架，用于构建用户界面。它易于上手，同时也能满足复杂应用的需求。Vue3引入了Composition API，让代码更加灵活和可复用。',
    excerpt: 'Vue3是一个渐进式JavaScript框架，用于构建用户界面...',
    category: '前端开发',
    tags: ['Vue', 'JavaScript', '前端'],
    status: 'published',
    views: 1234,
    likes: 56,
    createdAt: '2024-03-15',
    updatedAt: '2024-03-15'
  },
  {
    id: 2,
    title: 'JavaScript异步编程详解',
    content: 'JavaScript异步编程是现代Web开发中不可或缺的一部分。本文将详细介绍Promise、async/await等异步编程模式，帮助你更好地理解和使用它们。',
    excerpt: 'JavaScript异步编程是现代Web开发中不可或缺的一部分...',
    category: 'JavaScript',
    tags: ['JavaScript', '异步', 'Promise'],
    status: 'draft',
    views: 0,
    likes: 0,
    createdAt: '2024-03-20',
    updatedAt: '2024-03-20'
  },
  {
    id: 3,
    title: 'CSS Grid布局完全指南',
    content: 'CSS Grid是一个强大的二维布局系统，让网页布局变得更加简单和灵活。本文将深入探讨Grid布局的各种特性和使用技巧。',
    excerpt: 'CSS Grid是一个强大的二维布局系统...',
    category: 'CSS',
    tags: ['CSS', 'Grid', '布局'],
    status: 'published',
    views: 890,
    likes: 32,
    createdAt: '2024-03-10',
    updatedAt: '2024-03-12'
  }
]

let nextBlogId = 4

export function getProfile() {
  return Promise.resolve({ ...profile })
}

export function updateProfile(newProfile) {
  profile = { ...profile, ...newProfile }
  return Promise.resolve({ success: true, data: profile })
}

export function getBlogs() {
  return Promise.resolve([...blogs])
}

export function getBlogById(id) {
  const blog = blogs.find(b => b.id === parseInt(id))
  return Promise.resolve(blog ? { ...blog } : null)
}

export function createBlog(blogData) {
  const now = new Date().toISOString().split('T')[0]
  const newBlog = {
    id: nextBlogId++,
    ...blogData,
    excerpt: blogData.content.substring(0, 100) + '...',
    views: 0,
    likes: 0,
    createdAt: now,
    updatedAt: now
  }
  blogs.push(newBlog)
  return Promise.resolve({ success: true, data: newBlog })
}

export function updateBlog(id, blogData) {
  const index = blogs.findIndex(b => b.id === parseInt(id))
  if (index !== -1) {
    const now = new Date().toISOString().split('T')[0]
    blogs[index] = {
      ...blogs[index],
      ...blogData,
      excerpt: blogData.content.substring(0, 100) + '...',
      updatedAt: now
    }
    return Promise.resolve({ success: true, data: blogs[index] })
  }
  return Promise.resolve({ success: false, message: '博客不存在' })
}

export function deleteBlog(id) {
  const index = blogs.findIndex(b => b.id === parseInt(id))
  if (index !== -1) {
    blogs.splice(index, 1)
    return Promise.resolve({ success: true })
  }
  return Promise.resolve({ success: false, message: '博客不存在' })
}

export function publishBlog(id) {
  const blog = blogs.find(b => b.id === parseInt(id))
  if (blog) {
    blog.status = 'published'
    blog.updatedAt = new Date().toISOString().split('T')[0]
    return Promise.resolve({ success: true, data: blog })
  }
  return Promise.resolve({ success: false, message: '博客不存在' })
}
