import html

def generate_html():
    title = "衢州“乡村硅谷”OPC 社区建设发展白皮书"
    subtitle = "面向 AI 时代的一人公司基础设施平台与城乡个体创业操作系统"
    
    sections = [
        {
            "id": "intro",
            "title": "一、摘要",
            "content": """
            人工智能正在重塑社会生产关系。乡村硅谷所倡导的 OPC 社区，是把“普通人借助 AI 获得数字组织能力并形成稳定收入”的过程，做成一套可训练、可注册、可赋能、可接单、可认证、可持续的制度化系统。
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div class="bg-navy-50 p-4 rounded-lg border border-navy-100">
                    <div class="text-navy-600 font-bold mb-1">培训实践</div>
                    <div class="text-2xl font-black text-navy-900">4期 / 120人次</div>
                    <div class="text-xs text-navy-500 mt-1">五天四夜赋能训练营</div>
                </div>
                <div class="bg-navy-50 p-4 rounded-lg border border-navy-100">
                    <div class="text-navy-600 font-bold mb-1">落地主体</div>
                    <div class="text-2xl font-black text-navy-900">43个</div>
                    <div class="text-xs text-navy-500 mt-1">已注册落地主体样本</div>
                </div>
                <div class="bg-navy-50 p-4 rounded-lg border border-navy-100">
                    <div class="text-navy-600 font-bold mb-1">凡人路径</div>
                    <div class="text-2xl font-black text-navy-900">99% 普通人</div>
                    <div class="text-xs text-navy-500 mt-1">面向非精英的创富样本</div>
                </div>
            </div>
            """
        },
        {
            "id": "background",
            "title": "二、时代背景",
            "content": """
            <p class="mb-4">AI 已经使“一人即组织”从概念走向现实。未来的竞争不只是企业之间的竞争，更是谁能更快组织起大量具备 AI 能力的个体。</p>
            <div class="bg-gold-50 border-l-4 border-gold-500 p-4 my-4">
                <h4 class="font-bold text-gold-900 mb-2">浙江各地 OPC 竞赛底层逻辑：</h4>
                <ul class="list-disc list-inside space-y-1 text-gold-800 text-sm">
                    <li>抢夺 AI 时代的新生产力组织形式</li>
                    <li>抢夺低成本、高密度的新型市场主体</li>
                    <li>抢夺最会使用 AI 的未来人才</li>
                    <li>构建产业链“毛细血管型”服务能力</li>
                </ul>
            </div>
            <p>衢州的正确路径：不做杭州模式的追随者，做“凡人 OPC”的先行者。立足城乡现实，探索共富样本。</p>
            """
        },
        {
            "id": "theory",
            "title": "三、理论基础",
            "content": """
            <div class="bg-navy-900 text-white p-8 rounded-2xl mb-8 text-center">
                <div class="text-gold-400 text-sm uppercase tracking-widest mb-2">核心公式</div>
                <div class="text-3xl md:text-5xl font-black italic">
                    OPC = 个体主权 × AI 杠杆 × 数字组织能力
                </div>
            </div>
            <h4 class="font-bold mb-4 text-lg border-b pb-2">“五字诀”：方法论底座</h4>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                <div class="text-center p-4 bg-gray-50 rounded-xl">
                    <div class="text-2xl font-bold text-navy-700">小</div>
                    <div class="text-xs text-gray-500 mt-1">经济原子化</div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-xl">
                    <div class="text-2xl font-bold text-navy-700">易</div>
                    <div class="text-xs text-gray-500 mt-1">智力平权化</div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-xl">
                    <div class="text-2xl font-bold text-navy-700">快</div>
                    <div class="text-xs text-gray-500 mt-1">逻辑敏捷化</div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-xl">
                    <div class="text-2xl font-bold text-navy-700">轻</div>
                    <div class="text-xs text-gray-500 mt-1">结构虚拟化</div>
                </div>
                <div class="text-center p-4 bg-gray-50 rounded-xl">
                    <div class="text-2xl font-bold text-navy-700">灵</div>
                    <div class="text-xs text-gray-500 mt-1">路径柔性化</div>
                </div>
            </div>
            <h4 class="font-bold mb-4 text-lg border-b pb-2">“思想五论”：价值论支柱</h4>
            <div class="space-y-3">
                <div class="flex items-start gap-3">
                    <span class="bg-navy-100 text-navy-700 w-6 h-6 flex items-center justify-center rounded-full text-xs shrink-0 mt-1">1</span>
                    <div><strong>技术平权论：</strong>让技术红利回归个体，打破资本与学历垄断。</div>
                </div>
                <div class="flex items-start gap-3">
                    <span class="bg-navy-100 text-navy-700 w-6 h-6 flex items-center justify-center rounded-full text-xs shrink-0 mt-1">2</span>
                    <div><strong>超越自我论：</strong>AI 辅助完成从 0 到 1 的自我跃迁。</div>
                </div>
                <div class="flex items-start gap-3">
                    <span class="bg-navy-100 text-navy-700 w-6 h-6 flex items-center justify-center rounded-full text-xs shrink-0 mt-1">3</span>
                    <div><strong>全民共富论：</strong>凡人通过 AI 获得可复制的创收路径。</div>
                </div>
                <div class="flex items-start gap-3">
                    <span class="bg-navy-100 text-navy-700 w-6 h-6 flex items-center justify-center rounded-full text-xs shrink-0 mt-1">4</span>
                    <div><strong>银发 OPC 论：</strong>激活退休人群与经验型人群的生产力。</div>
                </div>
                <div class="flex items-start gap-3">
                    <span class="bg-navy-100 text-navy-700 w-6 h-6 flex items-center justify-center rounded-full text-xs shrink-0 mt-1">5</span>
                    <div><strong>强弱文明论：</strong>国家强弱取决于全民 AI 普及水平。</div>
                </div>
            </div>
            """
        },
        {
            "id": "cases",
            "title": "四、典型案例",
            "content": """
            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left border-collapse">
                    <thead>
                        <tr class="bg-navy-50 text-navy-900 border-b-2 border-navy-200">
                            <th class="p-4 font-bold">项目 / 主体</th>
                            <th class="p-4 font-bold">状态</th>
                            <th class="p-4 font-bold">核心方向与价值</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <tr>
                            <td class="p-4 font-bold">硅谷量化</td>
                            <td class="p-4"><span class="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">已落地</span></td>
                            <td class="p-4 text-gray-600">AI 辅助 A 股量化交易，实盘年收益率 54%</td>
                        </tr>
                        <tr>
                            <td class="p-4 font-bold">字由阅读</td>
                            <td class="p-4"><span class="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">已落地</span></td>
                            <td class="p-4 text-gray-600">阅读障碍 AI 排版系统，获杭创赛优胜</td>
                        </tr>
                        <tr>
                            <td class="p-4 font-bold">人参数</td>
                            <td class="p-4"><span class="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">已落地</span></td>
                            <td class="p-4 text-gray-600">无感心理检测系统，用户规模达 5 万</td>
                        </tr>
                        <tr>
                            <td class="p-4 font-bold">材料博士</td>
                            <td class="p-4"><span class="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">重点项目</span></td>
                            <td class="p-4 text-gray-600">氟化工智能研发，服务“中国氟谷”建设</td>
                        </tr>
                        <tr>
                            <td class="p-4 font-bold">名师手把手</td>
                            <td class="p-4"><span class="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">重点项目</span></td>
                            <td class="p-4 text-gray-600">AI 硬笔写字教学，多模态姿态监测与评分</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            """
        },
        {
            "id": "system",
            "title": "五、闭环设计",
            "content": """
            <div class="relative py-10">
                <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-navy-200 -translate-x-1/2"></div>
                <div class="space-y-12">
                    <div class="relative flex flex-col md:flex-row items-center md:justify-between group">
                        <div class="md:w-5/12 text-center md:text-right">
                            <h4 class="font-bold text-navy-900">1. 认知启蒙</h4>
                            <p class="text-sm text-gray-500 mt-1">筛选具备潜力与意愿的凡人种子</p>
                        </div>
                        <div class="z-10 bg-navy-600 text-white w-8 h-8 rounded-full flex items-center justify-center my-4 md:my-0 shadow-lg">1</div>
                        <div class="md:w-5/12"></div>
                    </div>
                    <div class="relative flex flex-col md:flex-row items-center md:justify-between group">
                        <div class="md:w-5/12"></div>
                        <div class="z-10 bg-navy-600 text-white w-8 h-8 rounded-full flex items-center justify-center my-4 md:my-0 shadow-lg">2</div>
                        <div class="md:w-5/12 text-center md:text-left">
                            <h4 class="font-bold text-navy-900">2. 培训发证</h4>
                            <p class="text-sm text-gray-500 mt-1">人社部门背书，建立能力基准线</p>
                        </div>
                    </div>
                    <div class="relative flex flex-col md:flex-row items-center md:justify-between group">
                        <div class="md:w-5/12 text-center md:text-right">
                            <h4 class="font-bold text-navy-900">3. 注册赋能</h4>
                            <p class="text-sm text-gray-500 mt-1">发放工具包、Token 与算力支持</p>
                        </div>
                        <div class="z-10 bg-navy-600 text-white w-8 h-8 rounded-full flex items-center justify-center my-4 md:my-0 shadow-lg">3</div>
                        <div class="md:w-5/12"></div>
                    </div>
                    <div class="relative flex flex-col md:flex-row items-center md:justify-between group">
                        <div class="md:w-5/12"></div>
                        <div class="z-10 bg-navy-600 text-white w-8 h-8 rounded-full flex items-center justify-center my-4 md:my-0 shadow-lg">4</div>
                        <div class="md:w-5/12 text-center md:text-left">
                            <h4 class="font-bold text-navy-900">4. 信用认证</h4>
                            <p class="text-sm text-gray-500 mt-1">方圆标志（CQM）背书，建立信任链</p>
                        </div>
                    </div>
                    <div class="relative flex flex-col md:flex-row items-center md:justify-between group">
                        <div class="md:w-5/12 text-center md:text-right">
                            <h4 class="font-bold text-navy-900">5. 业务接单</h4>
                            <p class="text-sm text-gray-500 mt-1">场景整合、任务拆解与订单导入</p>
                        </div>
                        <div class="z-10 bg-navy-600 text-white w-8 h-8 rounded-full flex items-center justify-center my-4 md:my-0 shadow-lg">5</div>
                        <div class="md:w-5/12"></div>
                    </div>
                </div>
            </div>
            """
        },
        {
            "id": "space",
            "title": "六、空间与运营",
            "content": """
            <p class="mb-4">乡村硅谷不仅是物理场域，更是“生产型空间”的重构。客房被改造为独立的 <strong>OPC 工作站</strong>。</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="p-5 rounded-xl border border-gray-100 shadow-sm bg-white">
                    <h5 class="font-bold mb-3 flex items-center gap-2"><span class="w-2 h-2 bg-navy-500 rounded-full"></span> 物理设施</h5>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li>• 15间独立工作站式客房</li>
                        <li>• 负一层“工作/社交/补给/展示”四合一</li>
                        <li>• 50万规模本地共享算力系统</li>
                        <li>• 悬崖休闲办公天台与多级景观工位</li>
                    </ul>
                </div>
                <div class="p-5 rounded-xl border border-gray-100 shadow-sm bg-white">
                    <h5 class="font-bold mb-3 flex items-center gap-2"><span class="w-2 h-2 bg-navy-500 rounded-full"></span> 运营机制</h5>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li>• 双线运营：前台社群 + 后勤保障</li>
                        <li>• 节奏运营：周度例会、月度路演</li>
                        <li>• 资源赋能：超级个体陪跑与凡人孵化</li>
                        <li>• 信用治理：CQM 认证导向的评价体系</li>
                    </ul>
                </div>
            </div>
            """
        }
    ]

    nav_html = ""
    for s in sections:
        nav_html += f'<a href="#{s["id"]}" class="block py-2 px-4 text-sm text-navy-600 hover:bg-navy-50 rounded-lg transition-colors">{s["title"]}</a>\n'

    sections_html = ""
    for s in sections:
        sections_html += f"""
        <section id="{s['id']}" class="mb-20 scroll-mt-24">
            <h2 class="text-2xl font-black text-navy-900 mb-8 flex items-center gap-4">
                <span class="w-10 h-1 bg-navy-600 rounded"></span>
                {s['title']}
            </h2>
            <div class="prose prose-navy max-w-none text-gray-700 leading-relaxed">
                {s['content']}
            </div>
        </section>
        """

    full_html = f"""<!DOCTYPE html>
<html lang="zh-CN" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700;900&display=swap');
        body {{
            font-family: 'Noto Sans SC', sans-serif;
        }}
        .bg-navy-900 {{ background-color: #0F172A; }}
        .text-navy-900 {{ color: #0F172A; }}
        .text-navy-700 {{ color: #1E293B; }}
        .text-navy-600 {{ color: #334155; }}
        .bg-navy-600 {{ background-color: #334155; }}
        .bg-navy-100 {{ background-color: #F1F5F9; }}
        .bg-navy-50 {{ background-color: #F8FAFC; }}
        .border-navy-100 {{ border-color: #F1F5F9; }}
        .border-navy-200 {{ border-color: #E2E8F0; }}
        .text-gold-400 {{ color: #FACC15; }}
        .text-gold-500 {{ color: #EAB308; }}
        .bg-gold-50 {{ background-color: #FEFCE8; }}
        .bg-gold-500 {{ background-color: #EAB308; }}
        .border-gold-500 {{ border-color: #EAB308; }}
        .text-gold-800 {{ color: #854D0E; }}
        .text-gold-900 {{ color: #713F12; }}
    </style>
</head>
<body class="bg-white text-gray-900 antialiased">

    <!-- Navbar (Mobile) -->
    <div class="lg:hidden sticky top-0 z-50 bg-white border-b p-4 flex justify-between items-center">
        <div class="font-black text-navy-900 tracking-tighter">乡村硅谷 OPC</div>
        <button id="menu-toggle" class="p-2 text-navy-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
    </div>

    <div class="max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-20 flex gap-12">
        
        <!-- Sidebar Navigation (Desktop) -->
        <aside class="hidden lg:block w-64 shrink-0">
            <div class="sticky top-12">
                <div class="mb-10 px-4">
                    <div class="text-xs text-navy-400 uppercase tracking-widest mb-1">Rural Silicon Valley</div>
                    <div class="text-xl font-black text-navy-900">OPC 白皮书</div>
                </div>
                <nav class="space-y-1">
                    {nav_html}
                </nav>
                <div class="mt-20 px-4">
                    <div class="text-[10px] text-gray-400">© 2026 乡村硅谷</div>
                    <div class="text-[10px] text-gray-400 mt-1">版本: V0.1 数字化演示版</div>
                </div>
            </div>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 max-w-3xl">
            
            <!-- Header -->
            <header class="mb-20">
                <div class="inline-block px-3 py-1 bg-navy-100 text-navy-600 text-xs font-bold rounded-full mb-4">内部讨论稿 / 数字化版</div>
                <h1 class="text-4xl md:text-5xl font-black text-navy-900 leading-tight mb-6">
                    {title}
                </h1>
                <p class="text-xl text-gray-500 leading-relaxed mb-8">
                    {subtitle}
                </p>
                <div class="flex items-center gap-6 text-sm text-gray-400 border-t pt-8">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 bg-navy-400 rounded-full"></span>
                        衢州 · 2026年4月
                    </div>
                    <div>受众：政府 / 国企 / 凡人创业者</div>
                </div>
            </header>

            <!-- Sections -->
            {sections_html}

            <!-- Final Footer -->
            <footer class="pt-20 border-t mt-20 text-center">
                <div class="text-3xl font-black text-navy-200 mb-4 italic italic">让平凡人，做不凡事</div>
                <div class="text-xs text-gray-400">Rural Silicon Valley OPC White Paper / Digital Showcase</div>
            </footer>
        </main>
    </div>

    <!-- Mobile Menu Overlay -->
    <div id="mobile-menu" class="hidden fixed inset-0 z-40 bg-white p-8">
        <button id="menu-close" class="absolute top-8 right-8 text-navy-900">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div class="space-y-6 mt-12">
            {nav_html.replace('text-sm', 'text-xl')}
        </div>
    </div>

    <script>
        const toggle = document.getElementById('menu-toggle');
        const close = document.getElementById('menu-close');
        const menu = document.getElementById('mobile-menu');

        toggle.onclick = () => menu.classList.remove('hidden');
        close.onclick = () => menu.classList.add('hidden');
        
        // Hide menu on link click
        document.querySelectorAll('#mobile-menu a').forEach(link => {{
            link.onclick = () => menu.classList.add('hidden');
        }});
    </script>
</body>
</html>
"""
    with open('/Users/yanghui/Desktop/乡村硅谷OPC白皮书_数字化演示版.html', 'w', encoding='utf-8') as f:
        f.write(full_html)

if __name__ == "__main__":
    generate_html()
