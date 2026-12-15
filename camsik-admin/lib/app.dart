import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'core/routes/app_routes.dart';
import 'core/theme/app_theme.dart';
import 'core/utils/session_manager.dart';
import 'modules/fleet/bloc/fleet_cubit.dart';
import 'modules/navigation/bloc/navigation_cubit.dart';
import 'modules/orders/bloc/orders_cubit.dart';
import 'modules/overview/bloc/overview_cubit.dart';
import 'modules/partners/bloc/partners_cubit.dart';
import 'modules/profile/bloc/profile_cubit.dart';

final GlobalKey<ScaffoldMessengerState> scaffoldMessengerKey =
    GlobalKey<ScaffoldMessengerState>();
final GlobalKey<NavigatorState> navigatorKey = GlobalKey<NavigatorState>();

class oursellersAdminApp extends StatefulWidget {
  const oursellersAdminApp({super.key});

  @override
  State<oursellersAdminApp> createState() => _oursellersAdminAppState();
}

class _oursellersAdminAppState extends State<oursellersAdminApp> {
  @override
  void initState() {
    super.initState();
    SessionManager.onForceLogout = () {
      navigatorKey.currentState?.pushNamedAndRemoveUntil(
        AppRoutes.login,
        (route) => false,
      );
    };
  }

  @override
  Widget build(BuildContext context) {
    return MultiBlocProvider(
      providers: [
        BlocProvider(create: (_) => NavigationCubit()),
        BlocProvider(create: (_) => OverviewCubit()),
        BlocProvider(create: (_) => OrdersCubit()),
        BlocProvider(create: (_) => PartnersCubit()),
        BlocProvider(create: (_) => FleetCubit()),
        BlocProvider(create: (_) => ProfileCubit()),
      ],
      child: MaterialApp(
        title: 'oursellers Admin',
        navigatorKey: navigatorKey,
        scaffoldMessengerKey: scaffoldMessengerKey,
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        initialRoute: AppRoutes.initial,
        onGenerateRoute: AppRoutes.onGenerateRoute,
      ),
    );
  }
}
