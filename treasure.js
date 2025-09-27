// 模拟宝藏地图API - 使用async/await重写
class TreasureMap {
    static async getInitialClue() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("在古老的图书馆里找到了第一个线索...");
            }, 1000);
        });
    }

    static async decodeAncientScript(clue) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!clue) {
                    reject("没有线索可以解码!");
                }
                resolve("解码成功!宝藏在一座古老的神庙中...");
            }, 1500);
        });
    }

    static async searchTemple(location) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const random = Math.random();
                if (random < 0.3) {
                    reject("糟糕!遇到了神庙守卫!需要重新尝试...");
                } else if (random < 0.6) {
                    reject("神庙入口被封锁了!寻找其他入口...");
                } else {
                    resolve("找到了一个神秘的箱子...");
                }
            }, 2000);
        });
    }

    static async openTreasureBox() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("恭喜!你找到了传说中的宝藏!");
            }, 1000);
        });
    }
    
    // 新增寻宝情节
    static async findMapFragment() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("在图书馆的旧书中发现了藏宝图碎片...");
            }, 1200);
        });
    }
    
    static async solveRiddle() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const random = Math.random();
                if (random < 0.4) {
                    reject("谜题太难了!需要更多时间思考...");
                } else {
                    resolve("成功解开了古老谜题!获得了神庙入口的线索...");
                }
            }, 1800);
        });
    }
}

// 游戏状态管理
class TreasureGame {
    constructor() {
        this.isPlaying = false;
        this.currentStep = 0;
        this.totalSteps = 6;
        this.logContainer = document.getElementById('logContainer');
        this.startBtn = document.getElementById('startBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.progressBar = document.querySelector('.progress');
        this.character = document.querySelector('.character');
        this.locations = document.querySelectorAll('.location');
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.resetBtn.addEventListener('click', () => this.resetGame());
    }
    
    async startGame() {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.startBtn.disabled = true;
        this.resetBtn.disabled = false;
        
        try {
            await this.findTreasureWithAsyncAwait();
        } catch (error) {
            this.addLog(`任务失败: ${error}`, 'error');
        }
        
        this.isPlaying = false;
        this.startBtn.disabled = false;
    }
    
    resetGame() {
        this.isPlaying = false;
        this.currentStep = 0;
        this.progressBar.style.width = '0%';
        this.character.style.left = '50px';
        this.character.style.top = '150px';
        
        this.locations.forEach(location => {
            location.classList.remove('active');
        });
        
        this.logContainer.innerHTML = '<div class="log-entry info">寻宝即将开始...</div>';
        this.startBtn.disabled = false;
        this.resetBtn.disabled = true;
    }
    
    updateProgress() {
        this.currentStep++;
        const progress = (this.currentStep / this.totalSteps) * 100;
        this.progressBar.style.width = `${progress}%`;
    }
    
    addLog(message, type = 'info') {
        const logEntry = document.createElement('div');
        logEntry.classList.add('log-entry', type);
        logEntry.textContent = message;
        this.logContainer.appendChild(logEntry);
        this.logContainer.scrollTop = this.logContainer.scrollHeight;
    }
    
    moveCharacterToLocation(locationIndex) {
        const locations = [
            { left: 140, top: 90 },   // 图书馆
            { left: 340, top: 190 },  // 解码器
            { left: 540, top: 120 },  // 神庙
            { left: 740, top: 220 }   // 宝藏
        ];
        
        if (locationIndex < locations.length) {
            const target = locations[locationIndex];
            this.character.style.left = `${target.left}px`;
            this.character.style.top = `${target.top}px`;
            
            // 激活当前地点
            this.locations.forEach((location, index) => {
                if (index === locationIndex) {
                    location.classList.add('active');
                } else {
                    location.classList.remove('active');
                }
            });
        }
    }
    
    async findTreasureWithAsyncAwait() {
        this.addLog("寻宝开始! 前往古老图书馆...", 'info');
        this.moveCharacterToLocation(0);
        this.updateProgress();
        
        // 步骤1: 获取初始线索
        const clue = await TreasureMap.getInitialClue();
        this.addLog(clue, 'success');
        this.updateProgress();
        
        // 步骤2: 寻找地图碎片 (新增情节)
        this.addLog("在图书馆中寻找更多线索...", 'info');
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mapFragment = await TreasureMap.findMapFragment();
        this.addLog(mapFragment, 'success');
        this.updateProgress();
        
        // 步骤3: 解码古老手稿
        this.addLog("前往解码器解读古老手稿...", 'info');
        this.moveCharacterToLocation(1);
        await new Promise(resolve => setTimeout(resolve, 1000));
        const location = await TreasureMap.decodeAncientScript(clue);
        this.addLog(location, 'success');
        this.updateProgress();
        
        // 步骤4: 解谜 (新增情节)
        this.addLog("需要解开一个古老谜题才能进入神庙...", 'info');
        await new Promise(resolve => setTimeout(resolve, 1000));
        try {
            const riddleSolution = await TreasureMap.solveRiddle();
            this.addLog(riddleSolution, 'success');
        } catch (error) {
            this.addLog(error, 'warning');
            // 重试解谜
            this.addLog("再次尝试解谜...", 'info');
            const riddleSolution = await TreasureMap.solveRiddle();
            this.addLog(riddleSolution, 'success');
        }
        this.updateProgress();
        
        // 步骤5: 搜索神庙
        this.addLog("前往神秘神庙...", 'info');
        this.moveCharacterToLocation(2);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        let templeResult;
        let attempts = 0;
        while (attempts < 3) {
            try {
                templeResult = await TreasureMap.searchTemple(location);
                break;
            } catch (error) {
                attempts++;
                this.addLog(`${error} (尝试 ${attempts}/3)`, 'warning');
                if (attempts >= 3) {
                    throw new Error("无法进入神庙，寻宝失败!");
                }
            }
        }
        
        this.addLog(templeResult, 'success');
        this.updateProgress();
        
        // 步骤6: 打开宝箱
        this.addLog("发现宝箱! 准备打开...", 'info');
        this.moveCharacterToLocation(3);
        await new Promise(resolve => setTimeout(resolve, 1000));
        const treasure = await TreasureMap.openTreasureBox();
        this.addLog(treasure, 'treasure-msg');
        this.updateProgress();
        
        this.addLog("寻宝成功完成! 你成为了传奇探险家!", 'success');
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    new TreasureGame();
});