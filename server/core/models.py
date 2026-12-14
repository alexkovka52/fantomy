import uuid
from django.db import models
from django.contrib.auth.models import User


class Profile(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    nickname = models.CharField(max_length=48)
    avatar = models.BinaryField(blank=True, default=bytes)
    revision = models.PositiveBigIntegerField(default=0)


class Limit(models.Model):
    key = models.CharField(primary_key=True, max_length=64)
    attempts = models.PositiveIntegerField(default=0)
    expires = models.DateTimeField(db_index=True)


class Record(models.Model):
    """One owner's incremental sync log. Tombstones prevent offline resurrection."""
    owner = models.ForeignKey(Profile, on_delete=models.CASCADE)
    kind = models.CharField(max_length=20)
    key = models.CharField(max_length=128)
    revision = models.PositiveBigIntegerField()
    value = models.JSONField(null=True)
    changed = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [models.UniqueConstraint(fields=['owner','kind','key'],name='unique_owner_record')]
        indexes = [models.Index(fields=['owner','revision'])]


class Detail(models.Model):
    record = models.OneToOneField(Record, primary_key=True, on_delete=models.CASCADE)

    class Meta:
        abstract = True


class Setting(Detail):
    value = models.CharField(max_length=64)


class Exam(Detail):
    started = models.DateTimeField(null=True)
    completed = models.DateTimeField(null=True)
    scene = models.CharField(max_length=128)
    language = models.CharField(max_length=8)
    mode = models.CharField(max_length=32)
    score = models.PositiveIntegerField()
    total = models.PositiveIntegerField()
    elapsed_ms = models.PositiveBigIntegerField(null=True)


class Question(models.Model):
    exam = models.ForeignKey(Exam,on_delete=models.CASCADE)
    position = models.PositiveIntegerField()
    structure = models.CharField(max_length=128)
    label = models.TextField()

    class Meta:
        constraints = [models.UniqueConstraint(fields=['exam','position'],name='unique_question')]


class Answer(models.Model):
    question = models.OneToOneField(Question,on_delete=models.CASCADE)
    correct = models.BooleanField()
    skipped = models.BooleanField()
    response = models.TextField()
    elapsed_ms = models.PositiveBigIntegerField(null=True)


class AnatomicalRecord(Detail):
    structure = models.CharField(max_length=128, db_index=True)

    class Meta:
        abstract = True


class Progress(AnatomicalRecord):
    visits = models.PositiveIntegerField()


class StudyEvent(AnatomicalRecord):
    elapsed_ms = models.PositiveBigIntegerField()


class Favorite(AnatomicalRecord):
    pass


class Review(AnatomicalRecord):
    due = models.DateTimeField()
    interval = models.PositiveIntegerField()
    ease = models.FloatField()


class SavedView(Detail):
    name = models.CharField(max_length=100)
    camera = models.JSONField()
    layers = models.JSONField()


class Collection(Detail):
    name = models.CharField(max_length=100)


class Membership(models.Model):
    collection = models.ForeignKey(Collection, on_delete=models.CASCADE)
    structure = models.CharField(max_length=128)

    class Meta:
        constraints = [models.UniqueConstraint(fields=['collection','structure'],name='unique_member')]


class Achievement(Detail):
    code = models.CharField(max_length=64)
