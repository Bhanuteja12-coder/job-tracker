from rest_framework import status
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
    )
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from .serializers import RegisterSerializer

@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception = True)
    serializer.save()
    
    return Response(serializer.data, status=status.HTTP_201_CREATED)

def user_data(user):
    return {
        'id': user.id,
        'username': user.username,
        'email': user.email,
    }

@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def login(request):
    user = authenticate (
        request,
        username=request.data.get('username'),
        password=request.data.get('password'),
    )
    if user is None:
        return Response(
            {'detail': 'wrong username or password'},
            status=status.HTTP_400_BAD_REQUEST,
        )
    token, _ = Token.objects.get_or_create(user=user)
    return Response({'token': token.key, 'user':user_data(user)})

@api_view(['POST'])
def logout(request):
    request.auth.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['GET'])
def me(request):
    return Response(user_data(request.user))