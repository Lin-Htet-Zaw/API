const URL = 'https://ezdvpbuziowblkzbdsiw.supabase.co';
const KEY = 'sb_publishable_u-cM2d9or7okRtUbjL5e6g_gjNhGuzd';
const _supabase = supabase.createClient(URL, KEY);

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const userInp = document.getElementById('username').value;
    const passInp = document.getElementById('password').value;
    const msg = document.getElementById('msg');

    msg.innerText = "Checking database...";

    // Database ထဲက profiles table မှာ သွားစစ်တာ
    const { data, error } = await _supabase
        .from('profiles')
        .select('*')
        .eq('username', userInp)
        .eq('password', passInp)
        .single();

    if (error || !data) {
        msg.style.color = "#f87171";
        msg.innerText = "Error: Access Denied!";
    } else {
        msg.style.color = "#4ade80";
        msg.innerText = "Success! Access Granted for " + data.username;
        // ဒီနေရာမှာ နောက် Page တစ်ခုကို လွှတ်လို့ရပါတယ်
    }
});