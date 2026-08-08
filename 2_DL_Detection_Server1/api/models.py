from django.db import models


class Person(models.Model):
    full_name = models.CharField(max_length=100)
    father_name = models.CharField(max_length=100)
    dob = models.DateField()
    gender = models.CharField(max_length=10)
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    photo = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField()

    class Meta:
        db_table = "person"
        managed = False

    def __str__(self):
        return self.full_name


class DrivingLicense(models.Model):
    person = models.ForeignKey(
        Person,
        on_delete=models.DO_NOTHING,
        db_column="person_id"
    )

    dl_number = models.CharField(max_length=30)
    issue_date = models.DateField()
    expiry_date = models.DateField()
    blood_group = models.CharField(max_length=5)
    vehicle_class = models.CharField(max_length=20)
    license_status = models.CharField(max_length=20)

    class Meta:
        db_table = "driving_license"
        managed = False

    def __str__(self):
        return self.dl_number


class Vehicle(models.Model):
    person = models.ForeignKey(
        Person,
        on_delete=models.DO_NOTHING,
        db_column="person_id"
    )

    vehicle_number = models.CharField(max_length=20)
    manufacturer = models.CharField(max_length=50)
    model = models.CharField(max_length=50)
    color = models.CharField(max_length=30)
    fuel_type = models.CharField(max_length=20)

    registration_date = models.DateField()
    registration_expiry = models.DateField()
    insurance_valid_until = models.DateField()
    puc_valid_until = models.DateField()

    rc_status = models.CharField(max_length=20)

    class Meta:
        db_table = "vehicle"
        managed = False

    def __str__(self):
        return self.vehicle_number


class VehicleViolation(models.Model):
    vehicle = models.ForeignKey(
        Vehicle,
        on_delete=models.DO_NOTHING,
        db_column="vehicle_id"
    )

    violation_type = models.CharField(max_length=50)
    severity = models.CharField(max_length=20)
    description = models.TextField()
    fine_amount = models.DecimalField(max_digits=10, decimal_places=2)
    violation_date = models.DateField()
    is_resolved = models.BooleanField()

    class Meta:
        db_table = "vehicle_violation"
        managed = False

    def __str__(self):
        return self.violation_type