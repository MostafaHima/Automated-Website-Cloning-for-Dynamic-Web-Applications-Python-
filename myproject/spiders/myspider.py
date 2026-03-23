from collections.abc import Iterable
from typing import Any
from scrapy.http import Response 
from playwright.async_api import Page
import scrapy
from scrapy.http import HtmlResponse 
from urllib.parse import urlparse
import os


class MyspiderSpider(scrapy.Spider):
    name = "myspider"
    unique_urls = set()
    
    def start_requests(self) -> Iterable[Any]:
        yield scrapy.Request(
            url = "https://triplan.ma/",
            callback=self.parse,
            meta={
                'url': "https://triplan.ma/",
                'playwright': True,
                "playwright_include_page": True,
                "playwright_context": "website_cloner",
                "playwright_context_kwargs": {'ignore_https_errors': True},
                "playwright_page_goto_kwargs": {
                    "wait_until": "networkidle",
                    'timeout': 170 * 1000
                }
            }
        )
    async def parse(self, response: Response):
 
        
        page:Page = response.meta['playwright_page']
        url = response.meta['url']

        content = await page.content()

        parsed = urlparse(url)
        path = parsed.path.strip("/") or "index"
        full_path = f"site/{path}/index.html"

        os.makedirs(os.path.dirname(full_path), exist_ok=True)

        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)
    
        
        response = HtmlResponse(url=response.url, body=content, encoding='utf-8')

        images = response.css('img::attr(src)').getall()
        links = response.css('link::attr(href)').getall()
        scripts = response.css("script::attr(src)").getall()

        urls = links + scripts 
        file_urls = [url for url in urls if url.startswith('https') and url !='https://triplan.ma/' and url]
        images_urls = [url for url in images if url.startswith('https') and url]

        yield {
                'image_urls': images_urls,
               "file_urls": file_urls,
            }
        
      
        if not self.unique_urls:
            urls = response.xpath('//*[@id="menu-1-0926381"]/li/a/@href').getall()
            for url in urls:
                self.unique_urls.add(url)

        for url in self.unique_urls:
            yield scrapy.Request(
                url=url,
                callback=self.parse,
                 meta={
                'url': url,
                'playwright': True,
                "playwright_include_page": True,
                "playwright_context": "website_cloner",
                "playwright_context_kwargs": {'ignore_https_errors': True},
                "playwright_page_goto_kwargs": {
                    "wait_until": "networkidle",
                    'timeout': 170 * 1000
                }
            }

            )

        
        
        
       

