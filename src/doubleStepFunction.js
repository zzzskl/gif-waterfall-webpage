/**
 * 终极版双阶段台阶函数
 * 
 * @param {number} x - 当前输入 x
 * @param {number} x0 - 起始 x 坐标 (在此之前函数保持不动)
 * @param {number} y0 - 【新增】起始 y 坐标 (初始值)
 * @param {number} a - 第二阶段突变的 x 坐标中心 (必须 > x0)
 * @param {number} level1 - 中间平台的高度 (绝对坐标)
 * @param {number} finalLevel - 最终结束的高度 (绝对坐标)
 * @param {number} k - (可选) 第一段响应速度
 * @param {number} n - (可选) 第二段开关硬度
 */
const DoubleStepFunction = (x, x0, y0, a, level1, finalLevel, k = 5, n = 20) => {
    const dx = x - x0;
    const da = a - x0;

    // 2. 计算第一段的增量 (从 y0 到 level1)
    const delta1 = level1 - y0;
    // 进度 0 -> 1
    const progress1 = 1 - Math.exp(-k * dx);
    const term1 = delta1 * progress1;

    // 3. 计算第二段的增量 (从 level1 到 finalLevel)
    const delta2 = finalLevel - level1;
    // 进度 0 -> 1 (希尔开关)
    const ratio = da / dx;
    const hillSwitch = 1 / (1 + Math.pow(ratio, n));
    const term2 = delta2 * hillSwitch;

    // 4. 总和 = 初始底座 + 第一段增量 + 第二段增量
    return y0 + term1 + term2;
};

export default DoubleStepFunction;