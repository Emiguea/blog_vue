<template>
  <div class="app-container">
    <header class="app-header">
      <h1>博客管理系统</h1>
      <nav class="app-nav">
        <router-link to="/profile" class="nav-link">个人管理</router-link>
        <router-link to="/blogs" class="nav-link">博客管理</router-link>
      </nav>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
</script>
