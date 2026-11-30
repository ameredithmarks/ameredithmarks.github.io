---
layout: default
title: Contact
permalink: /contact-us/
---
<section class="section split" markdown="1">
<div markdown="1">
## Contact

Ready to talk about your project? Contact me to learn more about our mission and work, or to become involved yourself.

{% if site.email != "" %}<a class="button" href="mailto:{{ site.email }}">Email me</a>{% endif %}
<a class="button" href="{{ site.linkedin }}">Message me on LinkedIn</a>
</div>
<div class="gallery">
{% include img.html src="contact-us-1.jpg" alt="" %}
{% include img.html src="contact-us-2.jpg" alt="" %}
{% include img.html src="contact-us-3.jpg" alt="" %}
</div>
</section>
