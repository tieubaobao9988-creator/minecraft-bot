const mineflayer = require('mineflayer') 
const Vec3 = require('vec3')

const bot = mineflayer.createBot({
  host: 'aemine.vn',
  port: 25565,
  username: 'Celes',
  version: '1.12.2'
})

let stage = 0 // 0 = chưa chọn, 1 = click slot 20, 2 = click slot 14, 3 = /home, 4 = /lay

// Hàm auto mục tiêu và giữ chuột phải
function autoTarget(bot) {
  console.log('⚔️ Bắt đầu auto mục tiêu và giữ chuột phải')
  
  setInterval(() => {
    const target = bot.nearestEntity(e => e.type === 'mob' || e.type === 'player')
    if (target) {
      const pos = target.position.offset(0, target.height / 2, 0)
      bot.lookAt(pos, true)
      bot.setQuickBarSlot(0) // luôn cầm item slot 0

      if (bot.heldItem) {
        bot.activateItem()
        setTimeout(() => bot.deactivateItem(), 50)
      }
    }
  }, 100)
}

bot.on('spawn', () => {
  console.log('✅ Bot đã vào server aemine.vn')

  // B1: Đăng nhập
  setTimeout(() => {
    bot.chat('/l maibao9988')
    console.log('🔑 Đã gửi lệnh đăng nhập')
  }, 2000)

  // B2: Mở menu chọn cụm (slot 4)
  setTimeout(() => {
    bot.setQuickBarSlot(4)
    bot.activateItem()
    console.log('🖱️ Đang mở menu chọn cụm...')
  }, 5000)
})

bot.on('windowOpen', (window) => {
  console.log('📂 Menu GUI đã mở:', window.title)

  if (stage === 0) {
    console.log('➡️ Click slot 20')
    bot.clickWindow(20, 0, 0)
    stage = 1

    setTimeout(() => {
      console.log('➡️ Click slot 14')
      bot.clickWindow(14, 0, 0)
      stage = 2

      // Sau khi chọn xong → /home
      setTimeout(() => {
        bot.chat('/home')
        stage = 3
        console.log('🏠 Bot đã gõ lệnh /home')

        // 2s sau mới tới stage /lay
        setTimeout(() => {
          bot.chat('/lay')
          stage = 4
          console.log('🛏️ Bot đã nằm xuống (/lay)')

          // ✅ chỉ sau khi /lay mới autoTarget
          setTimeout(() => {
            bot.setQuickBarSlot(0)
            autoTarget(bot)
          }, 2000)

        }, 500)

      }, 1000)

    }, 3000)
  }
})

bot.on('error', (err) => console.log('❌ Lỗi:', err))
