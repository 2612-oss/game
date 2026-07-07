let currentUser = "";
    let currentPassword = "";
    let isGameRunning = false;
    let isTransitioning = false; 
    
    let cheatSequence = [];
    const targetCheat = ["ArrowUp", "ArrowDown", "ArrowDown", "ArrowUp", "ArrowUp", "ArrowUp", "ArrowUp", "ArrowUp"];

    let player = { 
        x: 100, y: 200, size: 24, speed: 4.2, 
        lv: 1, exp: 0, maxExp: 100, job: "", color: "#ff5252", angle: 0,
        hp: 100, maxHp: 100, stamina: 100, maxStamina: 100,
        points: 0, str: 10, vit: 10, end: 10,
        equipped: null,
        dashTimer: 0, dashCooldown: 0, dashVx: 0, dashVy: 0
    };

    const itemDatabase = {
        "체육부": [
            { id: 1, name: "🔴 녹슨 철제 아령", type: "무기" },
            { id: 2, name: "👟 미끄럼방지 축구화", type: "신발" },
            { id: 3, name: "🏏 알루미늄 홈런 배트", type: "무기" },
            { id: 4, name: "🥤 걸쭉한 단백질 쉐이크", type: "보조" },
            { id: 5, name: "🎽 불꽃 마크 국가대표 져지", type: "방어구" }
        ],
        "방송부": [
            { id: 1, name: "🎤 특수 주파수 마이크", type: "무기" },
            { id: 2, name: "📢 고성능 오디오 확성기", type: "무기" },
            { id: 3, name: "🎛️ 멀티 채널 믹싱 콘솔", type: "보조" },
            { id: 4, name: "📜 전설의 황금 방송 대본", type: "보조" },
            { id: 5, name: "🎥 4K UHD 방송국 카메라", type: "방어구" }
        ],
        "선도부": [
            { id: 1, name: "🖊️ 끝이 날카로운 모나미 볼펜", type: "무기" },
            { id: 2, name: "📏 30cm 눈금 철제 자", type: "무기" },
            { id: 3, name: "🚨 고주파 호루라기", type: "보조" },
            { id: 4, name: "📕 무제한 벌점 기록 장부", type: "보조" },
            { id: 5, name: "🎖️ 번쩍이는 정의의 선도부 완장", type: "방어구" }
        ]
    };

    const rarities = [
        { name: "일반", color: "#ffffff", statPower: 5 },
        { name: "희귀", color: "#2196f3", statPower: 15 },
        { name: "레어", color: "#9c27b0", statPower: 35 },
        { name: "에픽", color: "#ff9800", statPower: 75 },
        { name: "레전더리", color: "#f44336", statPower: 180 }
    ];

    const loadingTips = [
        "몬스터가 스킬을 시전할 때는 슈퍼아머 상태이므로 일반 공격으로 끊을 수 없습니다!",
        "구석에서 몬스터를 때려도 몬스터는 집요하게 플레이어를 타겟팅해 역공합니다.",
        "원하는 만큼 수량을 입력 창에 적거나 MAX 버튼을 눌러 스탯을 한 번에 배분할 수 있습니다.",
        "오른쪽 포탈을 타고 다음 구역으로 넘어가면 더 강력한 장비를 얻을 수 있습니다."
    ];
    
    let monster = { 
        x: 300, y: 150, size: 26, hp: 40, maxHp: 40, type: "시험지", color: "#eceff1", speed: 1.2,
        stunTimer: 0, kx: 0, ky: 0, skillCastTimer: 0, skillMaxCast: 120, isCasting: false, skillX: 0, skillY: 0
    };

    let currentMap = 0; 
    const maps = [
        { 
            id: 0, name: "1학년 3반 교실 (Lv.1~10)", bgColor: "#2e3b34", gridColor: "#384a41", 
            monsterType: "쪽지 시험지", monsterColor: "#eceff1", hpMultiplier: 1.0, expGain: 35, monsterSpeed: 1.1, monsterDmg: 6, portalLabel: "▶ 복도 이동",
            skillName: "📄 갑작스런 수행평가 폭격", skillRadius: 90, skillMaxCast: 130, skillColor: "rgba(255, 23, 72, 0.25)", skillLineColor: "#ff1744"
        },
        { 
            id: 1, name: "중앙 복도 계단 (Lv.11~20)", bgColor: "#3a3530", gridColor: "#47413b", 
            monsterType: "잔소리 선도부장", monsterColor: "#d7ccc8", hpMultiplier: 2.5, expGain: 65, monsterSpeed: 1.4, monsterDmg: 14, portalLabel: "▶ 과학실 이동",
            skillName: "📢 주임교사 메가폰 잔소리", skillRadius: 130, skillMaxCast: 110, skillColor: "rgba(255, 152, 0, 0.25)", skillLineColor: "#ff9800"
        },
        { 
            id: 2, name: "심야의 과학실 (Lv.21~35)", bgColor: "#1f262e", gridColor: "#27313b", 
            monsterType: "해부용 인체모형", monsterColor: "#ff8a80", hpMultiplier: 5.0, expGain: 120, monsterSpeed: 1.8, monsterDmg: 26, portalLabel: "▶ 교무실 이동",
            skillName: "🧪 포르말린 유독 가스 노출", skillRadius: 165, skillMaxCast: 95, skillColor: "rgba(76, 175, 80, 0.25)", skillLineColor: "#4caf50"
        },
        { 
            id: 3, name: "본관 2층 교무실 (Lv.36~45)", bgColor: "#3e2723", gridColor: "#4e342e", 
            monsterType: "호랑이 담임선생님", monsterColor: "#ffb74d", hpMultiplier: 10.0, expGain: 230, monsterSpeed: 2.2, monsterDmg: 48, portalLabel: "▶ 교장실 이동",
            skillName: "🔥 분노의 사랑의 매 내려치기", skillRadius: 210, skillMaxCast: 85, skillColor: "rgba(244, 67, 54, 0.28)", skillLineColor: "#f44336"
        },
        { 
            id: 4, name: "최종 보스 구역: 교장실 (FINAL)", bgColor: "#1a237e", gridColor: "#283593", 
            monsterType: "★최종보스 교장선생님★", monsterColor: "#e040fb", hpMultiplier: 22.0, expGain: 500, monsterSpeed: 1.6, monsterDmg: 85, portalLabel: "◀ 교실 귀환",
            skillName: "👑 오의: 끝없는 훈화말씀 (초광역)", skillRadius: 280, skillMaxCast: 75, skillColor: "rgba(156, 39, 176, 0.3)", skillLineColor: "#e040fb"
        }
    ];

    let leftPortal = { x: 0, y: 170, width: 20, height: 60 };
    let rightPortal = { x: 580, y: 170, width: 20, height: 60 };

    let isAttacking = false;
    let attackTimer = 0;
    let slashAngle = 0;
    let slashSize = 22;
    let damageTexts = [];
    let projectiles = []; 
    let playerAfterimages = []; 
    let screenShake = 0;
    let monsterAttackCooldown = 0;
    let fieldItems = [];

    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const keys = {};

    function handleAuth() {
        const user = document.getElementById("username").value.trim();
        const pass = document.getElementById("password").value.trim();
        
        if(!user) { alert("이름을 입력해 주세요!"); return; }
        if(!pass) { alert("학번(비밀번호)을 입력해 주세요!"); return; }
        
        const savedData = localStorage.getItem(`rpg_school_v13_${user}`);
        if(savedData) {
            const parsed = JSON.parse(savedData);
            
            // 🔐 비밀번호 검증 시스템 가동
            if(parsed.password && parsed.password !== pass) {
                alert("❌ 학번이 일치하지 않습니다! 정확한 비밀번호를 입력해 주세요.");
                return;
            }
            
            currentUser = user;
            currentPassword = pass;
            player.lv = parsed.lv || 1;
            player.exp = parsed.exp || 0;
            player.maxExp = 100 + (player.lv * 45);
            player.job = parsed.job || "체육부";
            player.color = parsed.color || "#ff5252";
            player.str = parsed.str || 10;
            player.vit = parsed.vit || 10;
            player.end = parsed.end || 10;
            player.points = parsed.points !== undefined ? parsed.points : 0;
            player.equipped = parsed.equipped || null; 
            
            recalculateStats();
            player.hp = player.maxHp;
            player.stamina = player.maxStamina;
            player.x = 100; player.y = 200;
            
            startLoading();
        } else {
            currentUser = user;
            currentPassword = pass;
            player.lv = 1; player.exp = 0; player.maxExp = 100; player.points = 0;
            player.str = 10; player.vit = 10; player.end = 10; player.equipped = null;
            goToScreen("createScreen");
        }
    }

    function startLoading() {
        if(document.getElementById("createScreen").classList.contains("hidden") === false && !player.job) {
            alert("동아리를 선택해 주세요!"); return;
        }
        goToScreen("loadingScreen");
        document.getElementById("loadingTip").innerText = "💡 팁: " + loadingTips[Math.floor(Math.random() * loadingTips.length)];
        
        let progress = 0;
        const fillBar = document.getElementById("loadFill");
        const txtPercent = document.getElementById("loadPercent");
        
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 5) + 3; 
            if(progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => { startGame(); }, 200);
            }
            fillBar.style.width = progress + "%";
            txtPercent.innerText = progress + "%";
        }, 30);
    }

    function goToMainMenu() {
        isGameRunning = false;
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("keyup", handleKeyUp);
        saveGameData();
        goToScreen("authScreen");
    }

    function selectJob(jobName, color) {
        player.job = jobName; player.color = color;
        document.querySelectorAll('.job-btn').forEach(btn => btn.classList.remove('active'));
        if(jobName === '체육부') document.getElementById('btn-warrior').classList.add('active');
        if(jobName === '방송부') document.getElementById('btn-mage').classList.add('active');
        if(jobName === '선도부') document.getElementById('btn-thief').classList.add('active');
    }

    function startGame() {
        recalculateStats();
        player.hp = player.maxHp;
        player.stamina = player.maxStamina;
        saveGameData();
        goToScreen("gameScreen");
        initGame();
    }

    function saveGameData() {
        if(!currentUser) return;
        localStorage.setItem(`rpg_school_v13_${currentUser}`, JSON.stringify({
            password: currentPassword, // 학번 세이브 소실 방지
            lv: player.lv, exp: player.exp, job: player.job, color: player.color,
            str: player.str, vit: player.vit, end: player.end, points: player.points,
            equipped: player.equipped
        }));
    }

    function recalculateStats() {
        let gearHpBonus = 0;
        let gearStaminaBonus = 0;
        if(player.equipped) {
            gearHpBonus = player.equipped.rarityPower * 4;
            gearStaminaBonus = player.equipped.rarityPower * 1.5;
        }
        player.maxHp = 80 + (player.lv * 12) + (player.vit * 10) + gearHpBonus;
        player.maxStamina = 80 + (player.lv * 5) + (player.end * 4) + gearStaminaBonus;
        player.maxExp = 100 + (player.lv * 45);
    }

    function setStatAmountToMax() {
        document.getElementById("customStatAmount").value = player.points;
    }

    function upgradeStat(type) {
        if(player.points <= 0) {
            damageTexts.push({ x: player.x, y: player.y - 15, text: "투자할 스탯이 없습니다!", color: "#ff5252", timer: 20 });
            return;
        }
        let inputElement = document.getElementById("customStatAmount");
        let amountToUp = parseInt(inputElement.value);

        if(isNaN(amountToUp) || amountToUp <= 0) amountToUp = 1;
        if(amountToUp > player.points) amountToUp = player.points;
        
        player.points -= amountToUp;
        if(type === 'str') player.str += amountToUp;
        if(type === 'vit') {
            player.vit += amountToUp;
            recalculateStats();
            player.hp += (amountToUp * 10); 
        }
        if(type === 'end') {
            player.end += amountToUp;
            recalculateStats();
            player.stamina += (amountToUp * 4); 
        }
        
        recalculateStats();
        saveGameData();
        updateUI();
        damageTexts.push({ x: player.x, y: player.y - 30, text: `✨ 능력치 +${amountToUp} 투자 완료!`, color: "#00e676", timer: 30 });
    }

    function goToScreen(id) {
        document.getElementById("authScreen").classList.add("hidden");
        document.getElementById("createScreen").classList.add("hidden");
        document.getElementById("loadingScreen").classList.add("hidden");
        document.getElementById("gameScreen").classList.add("hidden");
        document.getElementById(id).classList.remove("hidden");
    }

    function initGame() {
        updateUI();
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("keyup", handleKeyUp);
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        fieldItems = []; 
        spawnFieldItemRandomly(1); 
        respawnMonster();
        cheatSequence = [];

        if(!isGameRunning) {
            isGameRunning = true;
            gameLoop();
        }
    }

    function handleKeyDown(e) {
        if(e.code === "Space" || e.code === "ShiftLeft" || e.code === "ShiftRight") e.preventDefault();

        if(["ArrowUp", "ArrowDown"].includes(e.code)) {
            cheatSequence.push(e.code);
            if(cheatSequence.length > targetCheat.length) cheatSequence.shift();

            if(JSON.stringify(cheatSequence) === JSON.stringify(targetCheat)) {
                triggerMaxLevelCheat();
                cheatSequence = [];
            }
        }

        if(keys[e.code]) return;
        keys[e.code] = true;

        if(e.code === "Space") useSkill(1);
        if(e.code === "KeyZ")  useSkill(2);
        if(e.code === "KeyX")  useSkill(3);
        if(e.code === "KeyC")  useSkill(4);
        if(e.code === "KeyV")  useSkill(5);

        if(e.code === "ShiftLeft" || e.code === "ShiftRight") {
            triggerPlayerDash();
        }
    }
    function handleKeyUp(e) { keys[e.code] = false; }

    function triggerMaxLevelCheat() {
        player.lv = 50;
        player.exp = 0;
        player.points += 500;
        
        recalculateStats();
        player.hp = player.maxHp;
        player.stamina = player.maxStamina;
        
        screenShake = 35;
        addAfterimages(10);
        saveGameData();
        updateUI();
        
        damageTexts.push({ 
            x: player.x, y: player.y - 40, 
            text: "🔮 히든 커맨드 발동! 즉시 졸업반(만렙) 달성!", 
            color: "#e040fb", timer: 70, isCrit: true 
        });
    }

    function triggerPlayerDash() {
        if(!isGameRunning || isTransitioning || player.dashCooldown > 0) return;
        let cost = 15; 
        if(player.stamina < cost) {
            damageTexts.push({ x: player.x, y: player.y - 15, text: "기력 부족!", color: "#ffeb3b", timer: 20 });
            return;
        }
        player.stamina -= cost;
        
        let dx = 0; let dy = 0;
        if (keys["ArrowUp"]) dy = -1;
        if (keys["ArrowDown"]) dy = 1;
        if (keys["ArrowLeft"]) dx = -1;
        if (keys["ArrowRight"]) dx = 1;
        
        let moveAngle = player.angle;
        if(dx !== 0 || dy !== 0) moveAngle = Math.atan2(dy, dx);
        
        let dashPower = 11;
        player.dashVx = Math.cos(moveAngle) * dashPower;
        player.dashVy = Math.sin(moveAngle) * dashPower;
        player.dashTimer = 12; player.dashCooldown = 30; 
        
        addAfterimages(4);
        updateUI();
    }

    function updateUI() {
        document.getElementById("uiName").innerText = currentUser;
        document.getElementById("uiJob").innerText = player.job;
        document.getElementById("uiLv").innerText = player.lv;
        
        document.getElementById("uiHpText").innerText = `${Math.max(0, Math.floor(player.hp))} / ${player.maxHp}`;
        document.getElementById("hpBar").style.width = `${(player.hp / player.maxHp) * 100}%`;
        document.getElementById("uiStaminaText").innerText = `${Math.floor(player.stamina)} / ${player.maxStamina}`;
        document.getElementById("staminaBar").style.width = `${(player.stamina / player.maxStamina) * 100}%`;

        document.getElementById("uiExpText").innerText = `${player.exp} / ${player.maxExp}`;
        document.getElementById("expBar").style.width = `${(player.exp / player.maxExp) * 100}%`;

        document.getElementById("statPoints").innerText = player.points;
        document.getElementById("statStr").innerText = player.str;
        document.getElementById("statVit").innerText = player.vit;
        document.getElementById("statEnd").innerText = player.end;

        const skillUi = document.getElementById("uiSkill");
        const list = getSkillList(player.job);
        let html = `<div style="font-weight:bold; color:#ffeb3b; margin-bottom:4px;">📋 동아리 기술 습득 목록 (레벨 제한)</div>`;
        list.forEach(s => {
            let statusColor = player.lv >= s.req ? "#00bcd4" : "#555da3";
            let lockText = player.lv >= s.req ? `[활성] 기력 ${s.cost}` : `🔒 Lv.${s.req} 필요`;
            html += `<div style="color: ${statusColor}; font-size:11px;">⚡ [${s.key}] ${s.name} - <small>${lockText}</small></div>`;
        });
        skillUi.innerHTML = html;

        const equipListUi = document.getElementById("equipList");
        if(player.equipped) {
            equipListUi.innerHTML = `
                <div class="equip-item" style="color: ${player.equipped.rarityColor}; border: 1px solid ${player.equipped.rarityColor}; padding: 5px; background: rgba(0,0,0,0.4);">
                    <div><b>${player.equipped.name}</b><br><small style="color:#aaa;">분류: ${player.equipped.type}</small></div>
                    <div style="text-align:right; font-weight:bold; color:#4caf50;">👑 파워 +${player.equipped.rarityPower}</div>
                </div>
            `;
        } else {
            equipListUi.innerHTML = `<div style="color: #8a8f96; font-size: 11px;">장착된 장비 없음 (보스 파밍 필요)</div>`;
        }
    }

    function spawnFieldItem(x, y) {
        const itemTypes = [
            { type: "potion", label: "🥛매점우유", color: "#ffffff" },
            { type: "drink", label: "☕캔커피", color: "#ffeb3b" }
        ];
        const pick = itemTypes[Math.floor(Math.random() * itemTypes.length)];
        fieldItems.push({ x: x, y: y, size: 16, type: pick.type, label: pick.label, color: pick.color, pulse: 0 });
    }

    function spawnFieldItemRandomly(count) {
        for(let i=0; i<count; i++) {
            let rx = Math.random() * (canvas.width - 120) + 60;
            let ry = Math.random() * (canvas.height - 120) + 60;
            spawnFieldItem(rx, ry);
        }
    }

    function tryDropEquipment() {
        if(Math.random() < 0.30) spawnFieldItem(monster.x, monster.y);
        if (Math.random() > 0.15) return; // 15% 장비 드롭율 유지

        const jobPool = itemDatabase[player.job];
        if (!jobPool) return;
        
        const randomBaseItem = jobPool[Math.floor(Math.random() * jobPool.length)];
        let rarityDice = Math.random() * 100 + (currentMap * 12);
        let selectedRarity = rarities[0]; 

        if(rarityDice > 95) selectedRarity = rarities[4];       
        else if(rarityDice > 75) selectedRarity = rarities[3];   
        else if(rarityDice > 50) selectedRarity = rarities[2];   
        else if(rarityDice > 25) selectedRarity = rarities[1];   

        const newGear = {
            name: `[${selectedRarity.name}] ${randomBaseItem.name}`,
            type: randomBaseItem.type,
            rarityName: selectedRarity.name,
            rarityColor: selectedRarity.color,
            rarityPower: selectedRarity.statPower
        };

        if(!player.equipped || newGear.rarityPower >= player.equipped.rarityPower) {
            player.equipped = newGear;
            damageTexts.push({ x: player.x, y: player.y - 40, text: `🎁 새 학업 장비 획득!! ${newGear.name}`, color: newGear.rarityColor, timer: 60, isCrit: true });
            recalculateStats(); saveGameData(); updateUI();
        }
    }

    function triggerMapTransition(nextMapIndex, startX) {
        if (isTransitioning) return;
        isTransitioning = true;
        const overlay = document.getElementById("fadeOverlay");
        overlay.style.opacity = "1"; 
        
        setTimeout(() => {
            currentMap = nextMapIndex; player.x = startX;
            fieldItems = [];
            if(Math.random() < 0.5) spawnFieldItemRandomly(1);
            respawnMonster();
            
            setTimeout(() => {
                overlay.style.opacity = "0"; isTransitioning = false;
            }, 150);
        }, 250); 
    }

    function getSkillList(job) {
        if(job === "체육부") {
            return [
                { req: 1,  key: "Space", name: "메가 태클", type: "melee", range: 55, dmg: 11, cost: 5, knock: 12, stun: 15 },
                { req: 5,  key: "Z",     name: "급식실 질주", type: "dash", range: 95, dmg: 24, cost: 12, knock: 25, stun: 40 },
                { req: 12, key: "X",     name: "덤벨 휠윈드", type: "melee", range: 115, dmg: 43, cost: 20, knock: 8, stun: 10 },
                { req: 22, key: "C",     name: "피구공 강타", type: "screen", dmg: 75, cost: 35, knock: 20, stun: 55 },
                { req: 35, key: "V",     name: "불꽃의 슛 레이저", type: "melee", range: 190, dmg: 210, cost: 55, knock: 45, stun: 85 }
            ];
        } else if(job === "방송부") {
            return [
                { req: 1,  key: "Space", name: "마이크 노이즈", type: "shoot", speed: 6, size: 5, color: "#00bcd4", dmg: 10, cost: 6, knock: 4, stun: 5 },
                { req: 5,  key: "Z",     name: "확성기 데시벨", type: "shoot", speed: 8, size: 10, color: "#ff5722", dmg: 25, cost: 15, knock: 22, stun: 18 },
                { req: 12, key: "X",     name: "지루한 교가 송출", type: "shoot", speed: 11, size: 6, color: "#e0f7fa", dmg: 45, cost: 24, knock: 5, stun: 35 },
                { req: 22, key: "C",     name: "음향 스피커 폭발", type: "screen", dmg: 80, cost: 40, knock: 2, stun: 45 },
                { req: 35, key: "V",     name: "교장선생님 훈화말씀", type: "ultimate_shoot", dmg: 230, cost: 60, knock: 35, stun: 95 }
            ];
        } else {
            return [
                { req: 1,  key: "Space", name: "볼펜 찌르기", type: "melee", range: 48, dmg: 13, cost: 4, knock: 3, stun: 8 },
                { req: 5,  key: "Z",     name: "벌점스티커 연타", type: "dash", range: 120, dmg: 30, cost: 10, knock: 14, stun: 25 },
                { req: 12, key: "X",     name: "교칙 유인물 날리기", type: "shoot", speed: 13, size: 4, color: "#fff", dmg: 36, cost: 18, knock: 6, stun: 12 },
                { req: 22, key: "C",     name: "30cm 철자 난무", type: "melee", range: 95, dmg: 95, cost: 30, knock: 5, stun: 45 },
                { req: 35, key: "V",     name: "선도부 오의: 무기정학", type: "screen", dmg: 200, cost: 50, knock: 10, stun: 75 }
            ];
        }
    }

    function addAfterimages(count) {
        for(let i = 0; i < count; i++) {
            playerAfterimages.push({
                x: player.x, y: player.y, angle: player.angle,
                color: player.color, size: player.size,
                alpha: 0.6 - (i * 0.15), delay: i * 3
            });
        }
    }

    function useSkill(index) {
        if(!isGameRunning || monster.hp <= 0 || isTransitioning) return;
        const list = getSkillList(player.job);
        const skill = list[index - 1];
        if(!skill) return; 

        if(player.lv < skill.req) {
            damageTexts.push({ x: player.x, y: player.y - 15, text: `🔒 아직 배울 수 없습니다! (필요 Lv.${skill.req})`, color: "#ff5252", timer: 25 });
            return;
        }
        if(player.stamina < skill.cost) {
            damageTexts.push({ x: player.x, y: player.y - 15, text: "기력 부족!", color: "#ffeb3b", timer: 20 });
            return;
        }

        player.stamina -= skill.cost;
        if(index > 1) addAfterimages(4);

        if(skill.type === "melee") {
            isAttacking = true; attackTimer = 10;
            slashSize = skill.range ? skill.range - 20 : 22;
            let dist = Math.hypot(player.x - monster.x, player.y - monster.y);
            if(dist < skill.range) hitMonster(skill.dmg, skill.knock, skill.stun);
        }
        else if(skill.type === "dash") {
            addAfterimages(6);
            player.x += Math.cos(player.angle) * skill.range;
            player.y += Math.sin(player.angle) * skill.range;
            player.x = Math.max(20, Math.min(canvas.width - 20, player.x));
            player.y = Math.max(20, Math.min(canvas.height - 20, player.y));
            
            let dist = Math.hypot(player.x - monster.x, player.y - monster.y);
            if(dist < 70) hitMonster(skill.dmg, skill.knock, skill.stun);
        }
        else if(skill.type === "shoot") {
            projectiles.push({
                x: player.x, y: player.y,
                vx: Math.cos(player.angle) * skill.speed, vy: Math.sin(player.angle) * skill.speed,
                size: skill.size, color: skill.color, dmg: skill.dmg, knock: skill.knock, stun: skill.stun
            });
        }
        else if(skill.type === "screen") {
            screenShake = 15; hitMonster(skill.dmg, skill.knock, skill.stun);
        }
        else if(skill.type === "ultimate_shoot") {
            screenShake = 25;
            projectiles.push({ 
                x: monster.x, y: 0, vx: 0, vy: 7, size: 30, color: "#ff5722", dmg: skill.dmg, isMeteor: true, knock: skill.knock, stun: skill.stun 
            });
        }
        updateUI();
    }

    function hitMonster(baseDmg, knockBack, stunDuration) {
        if (monster.hp <= 0) return;

        let gearWeaponPower = player.equipped ? player.equipped.rarityPower * 2.0 : 0;
        let statBonus = player.str * 1.5; 
        let finalBase = baseDmg + statBonus + (player.lv * 1.5) + gearWeaponPower;
        
        let dmg = Math.floor(Math.random() * (finalBase * 0.2)) + Math.floor(finalBase);
        monster.hp -= dmg;
        
        // 💯 정답 타격 텍스트 피드백 유지
        damageTexts.push({ x: monster.x, y: monster.y - 12, text: `💯 정답! -${dmg}`, color: "#ffeb3b", timer: 25, isCrit: baseDmg >= 150 });

        if (!monster.isCasting) {
            let angle = Math.atan2(monster.y - player.y, monster.x - player.x);
            monster.kx = Math.cos(angle) * knockBack; monster.ky = Math.sin(angle) * knockBack;
            monster.stunTimer = stunDuration;
        } else {
            damageTexts.push({ x: monster.x + 20, y: monster.y - 25, text: "🛡️슈퍼아머 상태", color: "#ff1744", timer: 12 });
        }

        if(monster.hp <= 0) {
            monster.hp = 0; monster.isCasting = false;
            gainExp(maps[currentMap].expGain);
            tryDropEquipment(); saveGameData(); updateUI(); 
            setTimeout(respawnMonster, 100);
        }
    }

    function gainExp(amount) {
        player.exp += amount;
        damageTexts.push({ x: player.x, y: player.y - 25, text: `+${amount} 학업성취도`, color: "#2196f3", timer: 30 });
        
        while(player.exp >= player.maxExp && player.lv < 50) {
            player.exp -= player.maxExp;
            player.lv++; player.points += 10; 
            
            recalculateStats();
            player.hp = player.maxHp; player.stamina = player.maxStamina;
            damageTexts.push({ x: player.x, y: player.y - 45, text: `🎉 학년 상승! [${player.lv}학년] 스탯+10 지급!`, color: "#ffeb3b", timer: 50, isCrit: true });
        }
        if(player.lv >= 50) { player.lv = 50; player.exp = 0; }
    }

    function explodeMonsterSkill() {
        monster.isCasting = false; screenShake = 18;

        if(player.dashTimer > 0) {
            damageTexts.push({ x: player.x, y: player.y - 25, text: "⭐ Perfect Dodge!", color: "#00e676", timer: 30, isCrit: true });
            return;
        }

        let currentSkillRadius = maps[currentMap].skillRadius;
        let dist = Math.hypot(player.x - monster.skillX, player.y - monster.skillY);
        
        if(dist < currentSkillRadius) {
            let baseDmg = maps[currentMap].monsterDmg * 2.5; 
            let finalDmg = Math.floor(baseDmg + Math.random() * 10);
            player.hp -= finalDmg;
            
            let angle = Math.atan2(player.y - monster.skillY, player.x - monster.skillX);
            player.x += Math.cos(angle) * 45; player.y += Math.sin(angle) * 45;
            player.x = Math.max(20, Math.min(canvas.width - 20, player.x));
            player.y = Math.max(20, Math.min(canvas.height - 20, player.y));

            damageTexts.push({ x: player.x, y: player.y - 12, text: `💥 오답 감점! -${finalDmg}`, color: "#ff1744", timer: 35, isCrit: true });
            updateUI();
            if(player.hp <= 0) playerDie();
        }
    }

    function playerDie() {
        screenShake = 30;
        damageTexts.push({ x: player.x, y: player.y - 15, text: `☠️ 낙제!`, color: "#ff5252", timer: 50, isCrit: true });
        alert(`학업 스트레스로 쓰러졌습니다! 첫 교실로 강제 후송됩니다.`);
        
        player.exp = Math.floor(player.exp * 0.7);
        player.x = 100; player.y = 200; currentMap = 0; 
        
        recalculateStats();
        player.hp = player.maxHp; player.stamina = player.maxStamina;
        saveGameData(); updateUI(); respawnMonster();
    }

    function update() {
        if(!isGameRunning || isTransitioning) return;

        if(player.hp < player.maxHp) {
            let hpRegenBonus = 0.04 + (player.vit * 0.004); 
            player.hp = Math.min(player.maxHp, player.hp + hpRegenBonus);
            updateUI();
        }
        if(player.stamina < player.maxStamina) {
            let staminaRegenBonus = 0.35 + (player.end * 0.015);
            player.stamina = Math.min(player.maxStamina, player.stamina + staminaRegenBonus);
            updateUI();
        }

        if(player.dashTimer > 0) {
            player.dashTimer--;
            player.x += player.dashVx; player.y += player.dashVy;
            player.x = Math.max(20, Math.min(canvas.width - 20, player.x));
            player.y = Math.max(20, Math.min(canvas.height - 20, player.y));
        } else {
            let dx = 0; let dy = 0;
            if (keys["ArrowUp"]) dy = -player.speed;
            if (keys["ArrowDown"]) dy = player.speed;
            if (keys["ArrowLeft"]) dx = -player.speed;
            if (keys["ArrowRight"]) dx = player.speed;

            player.x = Math.max(20, Math.min(canvas.width - 20, player.x + dx));
            player.y = Math.max(20, Math.min(canvas.height - 20, player.y + dy));
            if(dx !== 0 || dy !== 0) player.angle = Math.atan2(dy, dx);
        }

        if(player.dashCooldown > 0) player.dashCooldown--;

        fieldItems.forEach((item, idx) => {
            item.pulse += 0.08; 
            let distToItem = Math.hypot(player.x - item.x, player.y - item.y);
            if(distToItem < (player.size/2 + item.size/2 + 4)) {
                if(item.type === "potion") {
                    let heal = Math.floor(player.maxHp * 0.4);
                    player.hp = Math.min(player.maxHp, player.hp + heal);
                    damageTexts.push({ x: player.x, y: player.y - 18, text: `🥛 매점 우유 +${heal}`, color: "#4caf50", timer: 35 });
                } 
                else if(item.type === "drink") {
                    let energy = Math.floor(player.maxStamina * 0.6);
                    player.stamina = Math.min(player.maxStamina, player.stamina + energy);
                    damageTexts.push({ x: player.x, y: player.y - 18, text: `☕ 캔커피 충전 +${energy}`, color: "#ffeb3b", timer: 35 });
                }
                fieldItems.splice(idx, 1); saveGameData(); updateUI();
            }
        });

        // 👾 몬스터 AI 핵심 업데이트 루프 
        if(monster.hp > 0) {
            // 구석 구역 체크 및 밀림 가속 보정 (Stuck 해제 메커니즘)
            let isAtEdge = (monster.x <= 21 || monster.x >= canvas.width - 21 || monster.y <= 21 || monster.y >= canvas.height - 21);

            // 구석에 처박혀 맞고 있을 때도 기술 시전 기회를 박탈하지 않음
            if (monster.hp > 0 && !monster.isCasting) {
                let castChance = isAtEdge ? 0.025 : 0.01; // 구석에 몰리면 2.5배 확률로 독이 바짝 올라 카운터 기술 시전
                if(Math.random() < castChance) {
                    monster.isCasting = true; 
                    monster.skillCastTimer = 0;
                    monster.skillMaxCast = maps[currentMap].skillMaxCast; 
                    monster.skillX = player.x; // 벽 구석에 끼어도 플레이어 아래에 무조건 정확하게 타겟 조준
                    monster.skillY = player.y;
                }
            }

            if (monster.isCasting) {
                monster.skillCastTimer++;
                if(monster.skillCastTimer >= monster.skillMaxCast) explodeMonsterSkill(); 
            } 
            else if(monster.stunTimer > 0) {
                monster.stunTimer--;
                monster.x += monster.kx; monster.y += monster.ky;
                
                // 감속 마찰 저항
                monster.kx *= 0.85; monster.ky *= 0.85;
                
                // 벽 마찰 보정 (구석 강제 탈출 유도)
                if(monster.x <= 20) { monster.kx = 2.5; }
                if(monster.x >= canvas.width - 20) { monster.kx = -2.5; }
                if(monster.y <= 20) { monster.ky = 2.5; }
                if(monster.y >= canvas.height - 20) { monster.ky = -2.5; }
            } 
            else {
                let angleToPlayer = Math.atan2(player.y - monster.y, player.x - monster.x);
                monster.x += Math.cos(angleToPlayer) * monster.speed;
                monster.y += Math.sin(angleToPlayer) * monster.speed;
            }
        }

        monster.x = Math.max(20, Math.min(canvas.width - 20, monster.x));
        monster.y = Math.max(20, Math.min(canvas.height - 20, monster.y));

        if(monster.hp > 0 && player.dashTimer <= 0) {
            let distToPlayer = Math.hypot(player.x - monster.x, player.y - monster.y);
            let minDist = player.size / 2 + monster.size / 2;
            
            if(distToPlayer < minDist) {
                let overlap = minDist - distToPlayer;
                let pushAngle = Math.atan2(player.y - monster.y, player.x - monster.x);
                
                player.x += Math.cos(pushAngle) * (overlap * 0.5); player.y += Math.sin(pushAngle) * (overlap * 0.5);
                monster.x -= Math.cos(pushAngle) * (overlap * 0.5); monster.y -= Math.sin(pushAngle) * (overlap * 0.5);

                if(monster.stunTimer <= 0 && monsterAttackCooldown <= 0 && !monster.isCasting) {
                    let monsterDmg = maps[currentMap].monsterDmg + Math.floor(Math.random() * 4);
                    player.hp -= monsterDmg;
                    damageTexts.push({ x: player.x, y: player.y - 12, text: `💔 몸싸움 스트레스 -${monsterDmg}`, color: "#ff5252", timer: 20 });
                    screenShake = 6; monsterAttackCooldown = 40; updateUI();
                    if(player.hp <= 0) { playerDie(); return; }
                }
            }
        }
        if(monsterAttackCooldown > 0) monsterAttackCooldown--;

        if(player.x + player.size/2 > rightPortal.x && player.y > rightPortal.y && player.y < rightPortal.y + rightPortal.height) {
            if (currentMap < maps.length - 1) triggerMapTransition(currentMap + 1, 50);
            else triggerMapTransition(0, 100);
        }
        if(player.x - player.size/2 < leftPortal.x + leftPortal.width && player.y > leftPortal.y && player.y < leftPortal.y + leftPortal.height) {
            if (currentMap > 0) triggerMapTransition(currentMap - 1, 540);
        }

        projectiles.forEach((p, idx) => {
            p.x += p.vx; p.y += p.vy;
            let dist = Math.hypot(p.x - monster.x, p.y - monster.y);
            
            if(monster.hp > 0 && (p.isMeteor ? (p.y >= monster.y) : (dist < monster.size/2 + p.size))) {
                hitMonster(p.dmg, p.knock, p.stun); projectiles.splice(idx, 1);
            } else if(p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
                projectiles.splice(idx, 1);
            }
        });

        playerAfterimages.forEach((img, idx) => {
            if(img.delay > 0) {
                img.delay--;
            } else {
                img.alpha -= 0.05;
                if(img.alpha <= 0) playerAfterimages.splice(idx, 1);
            }
        });

        if(isAttacking) {
            attackTimer--; slashAngle = ((10 - attackTimer) / 10) * Math.PI;
            if(attackTimer <= 0) isAttacking = false;
        }

        damageTexts.forEach((d, i) => {
            d.y -= 0.8; d.timer--;
            if(d.timer <= 0) damageTexts.splice(i, 1);
        });

        if(screenShake > 0) screenShake--;
    }

    function draw() {
        if(!isGameRunning) return;
        ctx.save();
        if(screenShake > 0) {
            ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        }

        let theme = maps[currentMap];
        ctx.fillStyle = theme.bgColor; ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = theme.gridColor; ctx.lineWidth = 2;
        for(let i=0; i<canvas.width; i+=25) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
        }

        if(monster.hp > 0 && monster.isCasting) {
            ctx.save();
            let maxRadius = theme.skillRadius;
            let progressRatio = monster.skillCastTimer / monster.skillMaxCast;
            
            ctx.strokeStyle = theme.skillLineColor; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]);
            ctx.beginPath(); ctx.arc(monster.skillX, monster.skillY, maxRadius, 0, Math.PI * 2); ctx.stroke();

            ctx.fillStyle = theme.skillColor; ctx.beginPath();
            ctx.arc(monster.skillX, monster.skillY, maxRadius * progressRatio, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        }

        ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.font = "bold 13px Arial";
        ctx.fillText(`📍 위치: ${theme.name}`, 15, 25);

        if (currentMap > 0) {
            ctx.fillStyle = "#ffeb3b"; ctx.fillRect(leftPortal.x, leftPortal.y, leftPortal.width, leftPortal.height);
            ctx.fillStyle = "#fff"; ctx.font = "9px Arial"; ctx.fillText("◀ 뒷문", leftPortal.x + 2, leftPortal.y - 6);
        }

        ctx.fillStyle = "#2196f3"; ctx.fillRect(rightPortal.x, rightPortal.y, rightPortal.width, rightPortal.height);
        ctx.fillStyle = "#fff"; ctx.font = "9px Arial"; ctx.fillText(theme.portalLabel, rightPortal.x - 45, rightPortal.y - 6);

        fieldItems.forEach(item => {
            ctx.save(); ctx.translate(item.x, item.y);
            let sizeBounce = item.size + Math.sin(item.pulse) * 3;
            ctx.fillStyle = item.color; ctx.beginPath();
            ctx.moveTo(0, -sizeBounce/2); ctx.lineTo(sizeBounce/2, 0); ctx.lineTo(0, sizeBounce/2); ctx.lineTo(-sizeBounce/2, 0);
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "9px Arial"; ctx.textAlign = "center"; ctx.fillText(item.label, 0, -sizeBounce/2 - 4);
            ctx.restore();
        });

        playerAfterimages.forEach(img => {
            if(img.delay <= 0) {
                ctx.save(); ctx.translate(img.x, img.y); ctx.rotate(img.angle);
                ctx.fillStyle = img.color; ctx.globalAlpha = img.alpha;
                ctx.fillRect(-img.size/2, -img.size/2, img.size, img.size);
                ctx.restore();
            }
        });
        ctx.globalAlpha = 1.0;

        if(monster.hp > 0) {
            ctx.fillStyle = monster.color; ctx.fillRect(monster.x - monster.size/2, monster.y - monster.size/2, monster.size, monster.size);
            ctx.fillStyle = monster.isCasting ? "#ff1744" : "#111"; 
            ctx.fillRect(monster.x - 7, monster.y - 5, 4, 4); ctx.fillRect(monster.x + 3, monster.y - 5, 4, 4);

            ctx.fillStyle = "#fff"; ctx.font = "11px Arial";
            ctx.fillText(`${monster.isCasting ? `⚡ [${theme.skillName}]` : `[${monster.type}]`}`, monster.x - 40, monster.y - 28);
            
            ctx.fillStyle = "#111"; ctx.fillRect(monster.x - 25, monster.y - 21, 50, 4);
            ctx.fillStyle = monster.isCasting ? "#e040fb" : "#ff2a2a"; ctx.fillRect(monster.x - 25, monster.y - 21, (monster.hp / monster.maxHp) * 50, 4);

            if(monster.isCasting) {
                ctx.strokeStyle = "#ffeb3b"; ctx.lineWidth = 2; ctx.beginPath();
                ctx.arc(monster.x, monster.y - monster.size, 6, 0, (monster.skillCastTimer % 20) / 20 * Math.PI * 2); ctx.stroke();
            }
            if(monster.stunTimer > 0 && !monster.isCasting) {
                ctx.fillStyle = "#ffeb3b"; ctx.font = "bold 14px Arial";
                if(Math.floor(monster.stunTimer / 4) % 2 === 0) ctx.fillText("💫 당황!", monster.x - 22, monster.y - 38);
            }
        }

        if(player && player.x) {
            ctx.save(); ctx.translate(player.x, player.y); ctx.rotate(player.angle);
            ctx.fillStyle = player.dashTimer > 0 ? "#00e676" : player.color; ctx.fillRect(-player.size/2, -player.size/2, player.size, player.size);
            ctx.fillStyle = "#111"; ctx.fillRect(-10, -4, 4, 8); 

            if(isAttacking) {
                ctx.save(); ctx.rotate(-Math.PI/4 + slashAngle);
                ctx.fillStyle = "#ffffff"; ctx.fillRect(12, -3, slashSize, 5); 
                ctx.strokeStyle = "rgba(255, 255, 255, 0.7)"; ctx.lineWidth = 4;
                ctx.beginPath(); ctx.arc(0, 0, slashSize + 10, -Math.PI/4, Math.PI/4); ctx.stroke();
                ctx.restore();
            } else {
                ctx.fillStyle = "#ffffff"; ctx.fillRect(10, 6, 12, 3); 
            }
            ctx.restore();
        }

        projectiles.forEach(p => {
            ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        });

        damageTexts.forEach(d => {
            ctx.font = d.isCrit ? "bold 20px Courier New" : "bold 13px Arial";
            ctx.fillStyle = d.color || "#ffeb3b"; ctx.fillText(d.text, d.x - 15, d.y);
        });
        ctx.restore();
    }

    function respawnMonster() {
        monster.x = Math.random() * (canvas.width - 160) + 80;
        monster.y = Math.random() * (canvas.height - 120) + 80;
        let theme = maps[currentMap];
        monster.type = theme.monsterType; monster.color = theme.monsterColor;
        
        let lvScaling = player.lv * (4 + currentMap * 6);
        monster.hp = Math.floor((30 + lvScaling) * theme.hpMultiplier);
        monster.maxHp = monster.hp; monster.speed = theme.monsterSpeed;
        monster.stunTimer = 0; monster.isCasting = false; monster.skillCastTimer = 0;
    }

    function gameLoop() { 
        if(!isGameRunning) return;
        update(); draw(); requestAnimationFrame(gameLoop); 
    }