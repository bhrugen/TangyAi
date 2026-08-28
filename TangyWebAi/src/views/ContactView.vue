<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ArrowLeft, Check, Mail, MapPin, Phone, Send } from '@lucide/vue'

const submitted = ref(false)
const form = reactive({ name: '', email: '', message: '' })

function submitForm() {
  submitted.value = true
}
</script>

<template>
  <main class="contact-shell">
    <nav class="topbar contact-nav" aria-label="Primary navigation">
      <a class="brand" href="/"><ArrowLeft :size="18" /> Casa Limone</a>
      <div class="nav-links"><a class="contact-link" href="/contact" aria-current="page">Contact us</a><a class="admin-link" href="/admin">Manage menu</a></div>
    </nav>

    <section class="contact-layout" aria-labelledby="contact-title">
      <div class="contact-intro">
        <div class="contact-kicker"><span>01</span><p class="eyebrow">Come say hello</p></div>
        <h1 id="contact-title">Let’s make room for a good conversation.</h1>
        <p class="contact-lede">For reservations, private dinners, or a question for the kitchen, send us a note. We read every one.</p>
        <div class="contact-details">
          <a href="https://maps.google.com/?q=123+Lemon+Street" target="_blank" rel="noreferrer"><MapPin :size="19" /><span><small>Find us</small>123 Lemon Street, Little Italy</span></a>
          <a href="tel:+15550123456"><Phone :size="19" /><span><small>Call the restaurant</small>(555) 012-3456</span></a>
          <a href="mailto:hello@casalimone.example"><Mail :size="19" /><span><small>Write to us</small>hello@casalimone.example</span></a>
        </div>
        <div class="hours"><span class="eyebrow">At the table</span><p>Tuesday–Thursday · 5–10 PM<br />Friday–Saturday · 5–11 PM<br />Sunday · 4–9 PM</p></div>
      </div>

      <form class="contact-form" @submit.prevent="submitForm">
        <div v-if="submitted" class="contact-success" role="status"><span class="success-mark"><Check :size="22" /></span><p class="eyebrow">Message received</p><h2>We’ll be in touch soon.</h2><p>Thank you for reaching out to Casa Limone.</p></div>
        <template v-else>
          <div class="form-heading"><p class="eyebrow">Send a note</p><span>02</span></div>
          <h2>How can we help?</h2>
          <label>Your name<input v-model="form.name" required autocomplete="name" placeholder="Your name" /></label>
          <label>Email address<input v-model="form.email" required type="email" autocomplete="email" placeholder="you@example.com" /></label>
          <label>Message<textarea v-model="form.message" required rows="5" placeholder="Tell us what’s on your mind..."></textarea></label>
          <button class="button button-dark" type="submit"><Send :size="16" /> Send message</button>
        </template>
      </form>
    </section>
  </main>
</template>
