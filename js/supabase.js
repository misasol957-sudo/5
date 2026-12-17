/* ============================================================
   NOVA Store — подключение Supabase (клиент)
   Вставьте свои значения из Supabase Dashboard:
   Project Settings -> API -> Project URL / anon public key
   ============================================================ */
(function (global) {
  'use strict';

  // TODO: замените на данные вашего проекта Supabase
  const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
  const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

  const configured =
    SUPABASE_URL.indexOf('YOUR_PROJECT') === -1 &&
    SUPABASE_ANON_KEY.indexOf('YOUR_SUPABASE_ANON_KEY') === -1 &&
    global.supabase &&
    typeof global.supabase.createClient === 'function';

  const client = configured ? global.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

  global.App = Object.assign(global.App || {}, {
    supabase: client,
    supabaseConfig: {
      url: SUPABASE_URL,
      anonKey: SUPABASE_ANON_KEY,
      configured: !!client
    }
  });

  if (client) {
    console.info('[NOVA] Supabase client подключён');
  } else {
    console.info('[NOVA] Supabase не настроен: укажите SUPABASE_URL и SUPABASE_ANON_KEY в js/supabase.js');
  }
})(window);
