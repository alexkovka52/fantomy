from django.urls import path, re_path
from . import views

urlpatterns=[
    path('api/<str:action>',views.api),
    path('healthz',views.health),
    path('',views.static_app),
    re_path(r'^(?P<asset>(?:models/)?[\w.-]+\.(?:js|css|html|webmanifest|png|svg))$',views.static_app),
]
