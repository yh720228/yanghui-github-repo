from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

def create_gti_ppt():
    prs = Presentation()

    # Define GTI Blue
    GTI_BLUE = RGBColor(0, 32, 96)
    WHITE = RGBColor(255, 255, 255)
    CYAN = RGBColor(0, 255, 255)

    def apply_slide_background(slide):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = GTI_BLUE

    def add_title_subtitle(slide, title_text, subtitle_text=""):
        # Title
        title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(9), Inches(1))
        tf = title_box.text_frame
        tf.text = title_text
        p = tf.paragraphs[0]
        p.font.bold = True
        p.font.size = Pt(36)
        p.font.color.rgb = WHITE
        
        if subtitle_text:
            subtitle_box = slide.shapes.add_textbox(Inches(0.5), Inches(1.5), Inches(9), Inches(0.5))
            stf = subtitle_box.text_frame
            stf.text = subtitle_text
            sp = stf.paragraphs[0]
            sp.font.size = Pt(18)
            sp.font.color.rgb = CYAN

    # Slide 1: Cover
    slide_layout = prs.slide_layouts[6] # Blank
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2.5), Inches(9), Inches(2))
    tf = title_box.text_frame
    tf.text = "GTI INTERNATIONAL FORUM 2026\nPROPOSAL PRESENTATION"
    p = tf.paragraphs[0]
    p.font.bold = True
    p.font.size = Pt(44)
    p.font.color.rgb = WHITE
    p.alignment = PP_ALIGN.LEFT

    info_box = slide.shapes.add_textbox(Inches(0.5), Inches(5.5), Inches(9), Inches(1))
    itf = info_box.text_frame
    itf.text = "Venue: Barcelona, Spain | Date: February 2026\nPowered by Innovation & Excellence"
    ip = itf.paragraphs[0]
    ip.font.size = Pt(16)
    ip.font.color.rgb = CYAN

    # Slide 2: Project Background & Understanding
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    add_title_subtitle(slide, "Project Background & Understanding")
    
    content_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(9), Inches(4))
    ctf = content_box.text_frame
    ctf.word_wrap = True
    
    points = [
        ("BOUTIQUE", "Tailored and exclusive experiences designed for global tech visionaries and industry decision-makers."),
        ("ELITE", "A high-level assembly of the brightest minds, fostering impactful dialogues in the telecommunications sector."),
        ("GLOBAL", "Strategic cross-border ecosystem collaboration aimed at driving sustainable and ubiquitous intelligence.")
    ]
    
    for title, desc in points:
        p = ctf.add_paragraph()
        p.text = f"• {title}"
        p.font.bold = True
        p.font.size = Pt(24)
        p.font.color.rgb = CYAN
        
        p2 = ctf.add_paragraph()
        p2.text = f"  {desc}"
        p2.font.size = Pt(18)
        p2.font.color.rgb = WHITE
        p2.space_after = Pt(15)

    # Slide 3: Theme A
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    add_title_subtitle(slide, "Theme A: Integrated Intelligence, Open Source for Good")
    
    concept_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(4), Inches(4))
    cstf = concept_box.text_frame
    cstf.text = "Design Concept:\nA digital-first aesthetic merging neural network motifs with open-source node clusters. It symbolizes the organic growth of collaborative intelligence."
    cp = cstf.paragraphs[0]
    cp.font.color.rgb = WHITE
    cp.font.size = Pt(18)

    img_box = slide.shapes.add_textbox(Inches(5), Inches(2), Inches(4.5), Inches(4))
    itf = img_box.text_frame
    itf.text = "[Theme A KV Image Here]\n\nVisual Features:\n- Deep blue background\n- Glowing cyan data streams\n- Abstract GTI logo silhouette\n- High-tech holographic textures"
    ip = itf.paragraphs[0]
    ip.font.color.rgb = CYAN
    ip.font.size = Pt(16)

    # Slide 4: Theme B
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    add_title_subtitle(slide, "Theme B: Building a Ubiquitous, Trusted & Open AI Ecosystem")
    
    concept_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(4), Inches(4))
    cstf = concept_box.text_frame
    cstf.text = "Design Concept:\nA structural and transparent mesh of cubes representing 'Trust' and 'Openness'. It conveys a solid foundation for the global AI ecosystem."
    cp = cstf.paragraphs[0]
    cp.font.color.rgb = WHITE
    cp.font.size = Pt(18)

    img_box = slide.shapes.add_textbox(Inches(5), Inches(2), Inches(4.5), Inches(4))
    itf = img_box.text_frame
    itf.text = "[Theme B KV Image Here]\n\nVisual Features:\n- Minimalist architectural style\n- Crystalline textures\n- Soft-focus digital icons\n- Elegant layering of light and shadow"
    ip = itf.paragraphs[0]
    ip.font.color.rgb = CYAN
    ip.font.size = Pt(16)

    # Slide 5: Visual Identity Extension
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    add_title_subtitle(slide, "Visual Identity Extension")
    
    vi_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(9), Inches(4))
    vtf = vi_box.text_frame
    
    items = [
        ("Smart Badges", "NFC-enabled sleek black cards with metallic blue laser-etched GTI branding."),
        ("Premium Folders", "Eco-friendly matte-finish folders with embossed silver logo and tech-texture inner lining."),
        ("Curated Gifts", "Bespoke tech organizers featuring custom AI-inspired geometric patterns and high-grade materials.")
    ]
    
    for item, desc in items:
        p = vtf.add_paragraph()
        p.text = f"• {item}"
        p.font.bold = True
        p.font.size = Pt(22)
        p.font.color.rgb = CYAN
        
        p2 = vtf.add_paragraph()
        p2.text = f"  {desc}"
        p2.font.size = Pt(16)
        p2.font.color.rgb = WHITE
        p2.space_after = Pt(12)

    # Slide 6: Immersive Stage & Spatial Design
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    add_title_subtitle(slide, "Immersive Stage & Spatial Design")
    
    stage_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(9), Inches(4))
    stf = stage_box.text_frame
    
    designs = [
        ("270-Degree Curve LED", "A massive panoramic display that wraps around the audience, creating a fully immersive visual environment for keynote presentations."),
        ("Lounge-Style Seating", "Switching from traditional rows to ergonomic, premium lounge hubs to encourage networking and a collaborative atmosphere.")
    ]
    
    for d_title, d_desc in designs:
        p = stf.add_paragraph()
        p.text = f"• {d_title}"
        p.font.bold = True
        p.font.size = Pt(22)
        p.font.color.rgb = CYAN
        
        p2 = stf.add_paragraph()
        p2.text = f"  {d_desc}"
        p2.font.size = Pt(16)
        p2.font.color.rgb = WHITE
        p2.space_after = Pt(15)

    # Slide 7: Closing
    slide = prs.slides.add_slide(slide_layout)
    apply_slide_background(slide)
    
    close_box = slide.shapes.add_textbox(Inches(0.5), Inches(3), Inches(9), Inches(2))
    ctf = close_box.text_frame
    ctf.text = "Thank You for Your Attention"
    p = ctf.paragraphs[0]
    p.font.bold = True
    p.font.size = Pt(40)
    p.font.color.rgb = WHITE
    p.alignment = PP_ALIGN.CENTER

    contact_box = slide.shapes.add_textbox(Inches(0.5), Inches(5), Inches(9), Inches(1))
    cntf = contact_box.text_frame
    cntf.text = "Contact: secretariat@gti-forum.org\nwww.gti-forum.org"
    cp = cntf.paragraphs[0]
    cp.font.size = Pt(18)
    cp.font.color.rgb = CYAN
    cp.alignment = PP_ALIGN.CENTER

    # Save
    prs.save("/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/GTI_Forum_2026_Proposal_Presentation_DEMO.pptx")
    print("PPT created successfully at /project/GTI_Forum_2026_Proposal_Presentation_DEMO.pptx")

if __name__ == "__main__":
    create_gti_ppt()
