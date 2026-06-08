
import subprocess
import os

metadata = [
    {"date": "2025.12.01", "amount": "68.81"},
    {"date": "2025.11.13", "amount": "189.50"},
    {"date": "2025.11.01", "amount": "6.50"},
    {"date": "2025.10.31", "amount": "9.70"},
    {"date": "2025.10.28", "amount": "22.00"},
    {"date": "2025.10.28", "amount": "30.40"},
    {"date": "2025.10.28", "amount": "22.00"},
    {"date": "2025.10.28", "amount": "29.70"},
    {"date": "2025.10.27", "amount": "243.00"},
    {"date": "2025.10.27", "amount": "60.13"},
    {"date": "2025.10.27", "amount": "7.47"},
    {"date": "2025.10.27", "amount": "47.90"},
    {"date": "2025.10.27", "amount": "69.90"},
    {"date": "2025.10.27", "amount": "735.04"},
    {"date": "2025.10.27", "amount": "28.80"},
    {"date": "2025.10.26", "amount": "4.76"},
    {"date": "2025.10.26", "amount": "59.20"},
    {"date": "2025.10.26", "amount": "45.90"},
    {"date": "2025.10.26", "amount": "91.76"},
    {"date": "2025.10.26", "amount": "91.76"}
]

urls = [
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39068358897653T70Po6jx21j.pdf?Expires=1777994786&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=OFsLsFyuqc3Oh%2BTSp1EpgP6zJT4%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3987570735d9eO0gQD2F1Uhwu.pdf?Expires=1777994791&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=3%2F8GsRuY4MtyASlpJKJDEeriOdY%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39296161476yNJC1f11p5jp23.pdf?Expires=1777994797&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=AgmoHa0xTgTkxVfCII6ADitWHVU%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39242206787Fb6O4KNLo4x3R0.pdf?Expires=1777994810&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=vxy85K%2B%2B9CMefoiGWbIHXt%2Fl1po%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_391225500392BV0z0NBX0CXFz.pdf?Expires=1777994817&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=Qo4p25KzQNHevaSVtzokuyAY9v8%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_391121027154yQ007GqncuL9i.pdf?Expires=1777994834&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=fA398nOvuiTx2Q8ekVcsplH38ms%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3912225414ok127u2fz2M12M9.pdf?Expires=1777994840&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=R%2BE5Yumq7Na0uVctdaylCaSYv1k%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39107060258639QNb7OKn90R5.pdf?Expires=1777994847&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=TQbNXRTBmVReR8BAy8b%2FLXAYmvc%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3907743227L529w8Uv92h7Ect.pdf?Expires=1777994868&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=MXwwH1bhTgVe9ex%2B6lqar62rM8Q%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39068358897653T70Po6jx21j.pdf?Expires=1777994873&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=mDDyZjeHdlNOJCyLUzDPYYVElr8%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3907321484yS0p4RH66x40d17.pdf?Expires=1777994879&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=viqg7Nf49XOlbXrLFR4W8p5n%2FF8%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39063404650y53200L0a4Fd37.pdf?Expires=1777994884&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=1FfsDDtBGheC%2FuN37vUtR1LMYtE%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39076010941p01C8J5X2Ck4Z2.pdf?Expires=1777994890&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=emS2Glvc%2Fp54AsRci4eweNTt3hk%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3905192526gthi9qg1698dH5G.pdf?Expires=1777994897&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=RhNcJDPtaFgc7l24sNn2UR1taow%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3906549548Si8h06LX7x44W9R.pdf?Expires=1777994904&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=4gtd4szA8oTPuc5r%2FueN%2BL5ID6I%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39034926154Q5u31mqsShu665.pdf?Expires=1777994909&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=jBWMsbfkVzXHWCDSLoNvkg%2Bk37Y%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3903300677kw509U1Bw7h4vnR.pdf?Expires=1777994914&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=SCuG%2BhrEyHYCF4KIk%2BUnHNPBUAk%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_3903431808s150w504B1c2f54.pdf?Expires=1777994919&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=0%2Fc2Fx1QpWWLzYptUrHOLyxL0OM%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_39031758290up7J4fhuLj1QOf.pdf?Expires=1777994926&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=DdQZU3fXaNIt%2FPnggeBaeGSSSV8%3D",
    "https://einvoice-file.oss-cn-beijing.aliyuncs.com/cb/OSTB_390316369354QS49Btdf29DxK.pdf?Expires=1777994933&OSSAccessKeyId=LTAI5tGwmRASFE5dZxUEz6PA&Signature=Ok6eNsC4df7rCPwv%2F0fzMKByTCI%3D"
]

dest_root = "/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/invoices/taobao/batch_2"

for i, (m, url) in enumerate(zip(metadata, urls)):
    date_str = m["date"].replace(".", "-")
    amount = m["amount"]
    filename = f"{date_str}_{amount}_{i}.pdf"
    path = os.path.join(dest_root, filename)
    print(f"Downloading {filename}...")
    subprocess.run(["curl", "-o", path, url])
