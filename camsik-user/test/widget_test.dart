import 'package:flutter_test/flutter_test.dart';
import 'package:rsellers_user/app.dart';

void main() {
  testWidgets('oursellersUserApp smoke test', (WidgetTester tester) async {
    await tester.pumpWidget(const oursellersUserApp());
    expect(find.byType(oursellersUserApp), findsOneWidget);
  });
}
