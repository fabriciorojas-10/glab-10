from django.http import JsonResponse
from django.urls import path
from django.views.decorators.http import require_GET


@require_GET
def productos(request):
    return JsonResponse([
        {"codigo": 1, "descripcion": "Coca cola", "precio": 2.33},
        {"codigo": 2, "descripcion": "Fanta", "precio": 1.7},
    ], safe=False)


urlpatterns = [path("api/producto/", productos, name="productos")]
