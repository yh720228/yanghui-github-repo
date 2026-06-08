# Hugo AI Customer Service Logic & Templates

## Automatic Language Identification & Translation
- **Input**: Buyer message (any language).
- **Process**: Detect language -> Translate to English -> Generate Response (English) -> Translate to Buyer Language -> Send.

## Response Templates (Zero-Touch)

### 1. Order Confirmation (Automated)
**Subject**: Your Hugo Order #{{order_number}} is confirmed.
**Body**:
Hello {{customer_name}},
Thank you for choosing Hugo. Your order for {{product_name}} is being processed. 
Our fulfillment center in Quzhou (Rural Silicon Valley) is preparing your package.
We prioritize quality and sustainability in every step.

### 2. Shipping Update
**Subject**: Your Serenity is on the way!
**Body**:
Great news! Your Hugo order has been dispatched.
**Tracking Number**: {{tracking_number}}
**Carrier**: {{carrier_name}}
You can track your package here: {{tracking_link}}

### 3. Sizing/Technical Query (Koala)
**Question**: How do I use the breathing function?
**Answer**:
The Serenity Koala features a simple one-button activation. 
1. Open the concealed velcro at the back.
2. Insert 3 AAA batteries.
3. Press the right paw to activate the rhythmic breathing motion and soft light.
4. Press again to cycle through 4 soothing soundscapes.

### 4. Refund/Return Request (Auto-Audit)
**Policy**: 30-day "Zen" Guarantee.
**Logic**: 
- If 'Reason' = 'Defective' -> Auto-approve + Send return label.
- If 'Reason' = 'Change of mind' -> Approve + Deduct shipping fee.
**Template**: 
We're sorry to hear you're not satisfied. Your return request for #{{order_number}} has been approved. Please use the attached label to ship it back to our closest hub.

---
## Multilingual Support
- English (Primary)
- Chinese (Source)
- German (Market Target)
- French (Market Target)
- Spanish (Market Target)
