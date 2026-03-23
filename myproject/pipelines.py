
from typing import Any, Literal

from itemadapter import ItemAdapter
from scrapy import Request
from scrapy.http import Response
from scrapy.pipelines.images import ImagesPipeline
from scrapy.pipelines.files import FilesPipeline
from scrapy.pipelines.media import MediaPipeline, FileInfo
from urllib.parse import urlparse
from twisted.python.failure import Failure



class MyImagePipeline(ImagesPipeline):

    def file_path(self, request: Request, response: Response | None = None, info: MediaPipeline.SpiderInfo | None = None, *, item: Any = None) -> str:
        parsed_url = urlparse(request.url)
        path = parsed_url.path.lstrip('/')
        return path 

    

class MyFilesPipeline(FilesPipeline):

    def file_path(self, request: Request, response: Response | None = None, info: MediaPipeline.SpiderInfo | None = None, *, item: Any = None) -> str:
        parsed_url = urlparse(request.url)
        path = parsed_url.path.lstrip('/')
        return path
    