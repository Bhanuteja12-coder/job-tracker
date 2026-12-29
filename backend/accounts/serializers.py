from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from rest_framework import serializers

class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(required=True)
    password = serializers.CharField(write_only=True, trim_whitespace=False)
    confirm_password = serializers.CharField(write_only=True, trim_whitespace=False)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'confirm_password']
    
    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError('this username is taken')
        return value
    
    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('this email is taken')
        return value.lower()
    
    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError(
                {
                    'confirm_password': 'passwords do not match'
                }
            )
        user = User(username=data['username'], email=data['email'])
        try:
            validate_password(data['password'], user=user)
        except ValidationError as error:
            raise serializers.ValidationError({
                'password': list(error.messages)
            })
        return data
    
    def create(self, validation_data):
        validation_data.pop('confirm_password')
        return User.objects.create_user(**validation_data)
    
    
    