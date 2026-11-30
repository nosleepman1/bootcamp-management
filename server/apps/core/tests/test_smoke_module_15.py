from django.test import SimpleTestCase


class SmokeModule15Tests(SimpleTestCase):
    def test_module_constant_15(self):
        self.assertTrue(15 > 0)
