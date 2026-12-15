import 'package:flutter_test/flutter_test.dart';
import 'package:casmik_admin_app/app.dart';

void main() {
  testWidgets('oursellersAdminApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const oursellersAdminApp());
    expect(find.byType(oursellersAdminApp), findsOneWidget);
  });
}
