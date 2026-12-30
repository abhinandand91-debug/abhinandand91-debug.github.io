System.register("chunks:///_virtual/AddOnSettingsReader.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SymbolDefinition.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, SymbolKind;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SymbolKind = module.SymbolKind;
    }],
    execute: function () {
      cclegacy._RF.push({}, "0e3eammn6tEBZV39tFNJZ/3", "AddOnSettingsReader", undefined);
      /** Reads the optional parts of a machine file: free spins, jackpots and the bonus game. */
      var AddOnSettingsReader = exports('AddOnSettingsReader', /*#__PURE__*/function () {
        function AddOnSettingsReader(data, machine, symbols, problems) {
          this.data = data;
          this.machine = machine;
          this.symbols = symbols;
          this.problems = problems;
        }
        var _proto = AddOnSettingsReader.prototype;
        _proto.readEverything = function readEverything() {
          this.readFreeSpins();
          this.readJackpot();
          this.readPickBonus();
        };
        _proto.readFreeSpins = function readFreeSpins() {
          var _freeSpins$awards,
            _this = this;
          var freeSpins = this.data.freeSpins;
          if (!(freeSpins != null && (_freeSpins$awards = freeSpins.awards) != null && _freeSpins$awards.length)) {
            return;
          }
          if (this.machine.indexOfKind(SymbolKind.Scatter) < 0) {
            this.problems.push('freeSpins needs a symbol of the kind scatter.');
          }
          if (!(freeSpins.winMultiplier >= 1)) {
            this.problems.push('freeSpins.winMultiplier must be 1 or more.');
          }
          freeSpins.awards.forEach(function (award, awardIndex) {
            if (!(award.scatters >= 1 && award.spins >= 1)) {
              _this.problems.push("freeSpins award " + (awardIndex + 1) + " needs scatters and spins of 1 or more.");
            }
          });
          this.machine.freeSpins = {
            awards: freeSpins.awards,
            winMultiplier: freeSpins.winMultiplier
          };
        };
        _proto.readJackpot = function readJackpot() {
          var _jackpot$tiers;
          var jackpot = this.data.jackpot;
          if (!(jackpot != null && (_jackpot$tiers = jackpot.tiers) != null && _jackpot$tiers.length)) {
            return;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(jackpot.tiers), _step; !(_step = _iterator()).done;) {
            var tier = _step.value;
            if (!(tier.symbolCount >= 1 && tier.startValue >= 1 && tier.contributionPercent >= 0)) {
              this.problems.push("Jackpot \"" + tier.name + "\" needs a symbolCount and startValue of 1 or more.");
            }
          }
          this.machine.jackpot = {
            symbol: this.symbols.find(jackpot.symbol, 'jackpot.symbol'),
            tiers: jackpot.tiers
          };
        };
        _proto.readPickBonus = function readPickBonus() {
          var _bonus$prizes,
            _bonus$triggerReels,
            _this2 = this;
          var bonus = this.data.pickBonus;
          if (!(bonus != null && (_bonus$prizes = bonus.prizes) != null && _bonus$prizes.length)) {
            return;
          }
          if (!(bonus.picks >= 1 && bonus.boxes >= bonus.picks)) {
            this.problems.push('pickBonus needs at least 1 pick, and at least as many boxes as picks.');
          }
          var triggerReels = (_bonus$triggerReels = bonus.triggerReels) != null ? _bonus$triggerReels : [];
          if (triggerReels.length === 0) {
            this.problems.push('pickBonus.triggerReels is empty.');
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(triggerReels.filter(function (triggerReel) {
              return triggerReel < 0 || triggerReel >= _this2.data.reels;
            })), _step2; !(_step2 = _iterator2()).done;) {
            var reel = _step2.value;
            this.problems.push("pickBonus uses reel " + reel + ". Reels go from 0 (left) to " + (this.data.reels - 1) + ".");
          }
          bonus.prizes.forEach(function (prize, prizeIndex) {
            if (!(prize.totalBets >= 1 && prize.weight >= 1)) {
              _this2.problems.push("pickBonus prize " + (prizeIndex + 1) + " needs totalBets and weight of 1 or more.");
            }
          });
          this.machine.pickBonus = {
            triggerSymbol: this.symbols.find(bonus.triggerSymbol, 'pickBonus.triggerSymbol'),
            triggerReels: triggerReels,
            boxes: bonus.boxes,
            picks: bonus.picks,
            prizes: bonus.prizes
          };
        };
        return AddOnSettingsReader;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BalanceLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts', './creditText.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, SlotPart, formatCredits;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      formatCredits = module.formatCredits;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "a3accvIozlJkKQQwmrhi28v", "BalanceLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the player's credits. */
      var BalanceLabel = exports('BalanceLabel', (_dec = ccclass('BalanceLabel'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(BalanceLabel, _SlotPart);
        function BalanceLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "balanceText", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = BalanceLabel.prototype;
        // It waits for winShown instead of listening to the wallet, because the wallet is paid
        // before the win is shown. Otherwise the label would give away what a bonus game is worth.
        _proto.connect = function connect() {
          this.machine.spinStarted.on(this.refresh, this);
          this.machine.winShown.on(this.refresh, this);
          this.refresh();
        };
        _proto.disconnect = function disconnect() {
          this.machine.spinStarted.off(this);
          this.machine.winShown.off(this);
        };
        _proto.refresh = function refresh() {
          this.balanceText.string = formatCredits(this.machine.session.wallet.balance);
        };
        return BalanceLabel;
      }(SlotPart), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "balanceText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Bet.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Signal.ts'], function (exports) {
  var _createClass, cclegacy, Signal;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      Signal = module.Signal;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3790aXRIh5AqaHVuyRMkI6E", "Bet", undefined);

      /** The bet the player chose. The line bet is played on every payline. */
      var Bet = exports('Bet', /*#__PURE__*/function () {
        function Bet(machine) {
          this.changed = new Signal();
          this.lineBetIndex = void 0;
          this.machine = machine;
          this.lineBetIndex = machine.defaultLineBetIndex;
        }
        var _proto = Bet.prototype;
        _proto.increase = function increase() {
          if (this.canIncrease) {
            this.select(this.lineBetIndex + 1);
          }
        };
        _proto.decrease = function decrease() {
          if (this.canDecrease) {
            this.select(this.lineBetIndex - 1);
          }
        }

        /** Chooses a bet by its place in the machine's lineBets. */;
        _proto.select = function select(newIndex) {
          this.lineBetIndex = Math.max(0, Math.min(newIndex, this.machine.lineBets.length - 1));
          this.changed.emit();
        };
        _createClass(Bet, [{
          key: "lineBet",
          get: function get() {
            return this.machine.lineBets[this.lineBetIndex];
          }
        }, {
          key: "totalBet",
          get: function get() {
            return this.lineBet * this.machine.paylines.length;
          }
        }, {
          key: "canIncrease",
          get: function get() {
            return this.lineBetIndex < this.machine.lineBets.length - 1;
          }
        }, {
          key: "canDecrease",
          get: function get() {
            return this.lineBetIndex > 0;
          }
        }]);
        return Bet;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BetSelector.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts', './creditText.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, Label, SlotPart, formatCredits;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      Label = module.Label;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      formatCredits = module.formatCredits;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "40ec7+D4QJPXZcNG0iVgYRc", "BetSelector", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the total bet, with one button to raise it and one to lower it. */
      var BetSelector = exports('BetSelector', (_dec = ccclass('BetSelector'), _dec2 = property(Button), _dec3 = property(Button), _dec4 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(BetSelector, _SlotPart);
        function BetSelector() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "raiseButton", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lowerButton", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "betText", _descriptor3, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = BetSelector.prototype;
        _proto.connect = function connect() {
          var bet = this.machine.session.bet;
          this.raiseButton.node.on(Button.EventType.CLICK, bet.increase, bet);
          this.lowerButton.node.on(Button.EventType.CLICK, bet.decrease, bet);
          bet.changed.on(this.refresh, this);
          this.machine.busyChanged.on(this.refresh, this);
          this.refresh();
        };
        _proto.disconnect = function disconnect() {
          var _this$raiseButton$nod, _this$lowerButton$nod;
          var bet = this.machine.session.bet;
          (_this$raiseButton$nod = this.raiseButton.node) == null || _this$raiseButton$nod.off(Button.EventType.CLICK, bet.increase, bet);
          (_this$lowerButton$nod = this.lowerButton.node) == null || _this$lowerButton$nod.off(Button.EventType.CLICK, bet.decrease, bet);
          bet.changed.off(this);
          this.machine.busyChanged.off(this);
        };
        _proto.refresh = function refresh() {
          var bet = this.machine.session.bet;
          this.betText.string = formatCredits(bet.totalBet);
          this.raiseButton.interactable = !this.machine.isBusy && bet.canIncrease;
          this.lowerButton.interactable = !this.machine.isBusy && bet.canDecrease;
        };
        return BetSelector;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "raiseButton", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "lowerButton", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "betText", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/creditText.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports('formatCredits', formatCredits);
      cclegacy._RF.push({}, "fb360efaBFA8bRv5C2Iw/5D", "creditText", undefined);
      /** Writes credits the same way everywhere: 12500 becomes "12,500". */
      function formatCredits(credits) {
        return credits.toString().replace(/\B(?=(\d{3})+$)/g, ',');
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DrumReelView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ReelView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, ReelView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      ReelView = module.ReelView;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "7a1e3vd53RL/40U79CRoK0h", "DrumReelView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var DEGREES_PER_RADIAN = 180 / Math.PI;

      /**
       * A 3D reel. The symbols turn around a drum, like in a real slot machine.
       * It needs a camera with the projection PERSPECTIVE. The demo scene "Fruit 5x3 Bonus 3D" has the right settings.
       */
      var DrumReelView = exports('DrumReelView', (_dec = ccclass('DrumReelView'), _dec2 = property({
        tooltip: 'The distance between two rows, measured along the drum'
      }), _dec3 = property({
        tooltip: 'A smaller drum looks rounder'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_ReelView) {
        _inheritsLoose(DrumReelView, _ReelView);
        function DrumReelView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ReelView.call.apply(_ReelView, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "rowHeight", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "drumRadius", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = DrumReelView.prototype;
        _proto.place = function place(symbol, row) {
          // The middle row faces the player. Every other row is turned away by its distance from the middle.
          var middleRow = (this.rowCount - 1) / 2;
          var angle = (middleRow - row) * this.rowHeight / this.drumRadius;
          var height = Math.sin(angle) * this.drumRadius;
          var depth = (1 - Math.cos(angle)) * this.drumRadius;
          symbol.setPosition(0, height, -depth);
          symbol.setRotationFromEuler(-angle * DEGREES_PER_RADIAN, 0, 0);
        };
        return DrumReelView;
      }(ReelView), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "rowHeight", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 185;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "drumRadius", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 340;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FlatReelView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ReelView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, ReelView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      ReelView = module.ReelView;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "f8252CG7pdAR6zzq4Ai5Yx4", "FlatReelView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** A flat 2D reel. The symbols move straight down inside a mask. */
      var FlatReelView = exports('FlatReelView', (_dec = ccclass('FlatReelView'), _dec2 = property({
        tooltip: 'The distance between two rows'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_ReelView) {
        _inheritsLoose(FlatReelView, _ReelView);
        function FlatReelView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ReelView.call.apply(_ReelView, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "rowHeight", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FlatReelView.prototype;
        _proto.place = function place(symbol, row) {
          var middleRow = (this.rowCount - 1) / 2;
          symbol.setPosition(0, (middleRow - row) * this.rowHeight, 0);
        };
        return FlatReelView;
      }(ReelView), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "rowHeight", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 185;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FreeSpinsAddOn.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FreeSpinsFeature.ts', './SlotPart.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, warn, FreeSpinsFeature, SlotPart;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      warn = module.warn;
    }, function (module) {
      FreeSpinsFeature = module.FreeSpinsFeature;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _class;
      cclegacy._RF.push({}, "e1a44k4KypLooa9hnRyyz1e", "FreeSpinsAddOn", undefined);
      var ccclass = _decorator.ccclass,
        executionOrder = _decorator.executionOrder;

      /** Switches on free spins. The settings are under "freeSpins" in the machine file. */
      var FreeSpinsAddOn = exports('FreeSpinsAddOn', (_dec = ccclass('FreeSpinsAddOn'), _dec2 = executionOrder(-50), _dec(_class = _dec2(_class = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(FreeSpinsAddOn, _SlotPart);
        function FreeSpinsAddOn() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          /** The rules and values, or null when the machine file has no settings for them. */
          _this.feature = null;
          return _this;
        }
        var _proto = FreeSpinsAddOn.prototype;
        _proto.connect = function connect() {
          if (!this.machine.definition.freeSpins) {
            warn("SlotKit: \"" + this.node.name + "\" does nothing, because the machine file has no freeSpins settings.");
            return;
          }
          this.feature = new FreeSpinsFeature(this.machine.definition);
          this.machine.addFeature(this.feature);
        };
        _proto.disconnect = function disconnect() {};
        return FreeSpinsAddOn;
      }(SlotPart)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FreeSpinsFeature.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotFeature.ts', './SymbolDefinition.ts', './Signal.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, SlotFeature, SymbolKind, Signal;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SlotFeature = module.SlotFeature;
    }, function (module) {
      SymbolKind = module.SymbolKind;
    }, function (module) {
      Signal = module.Signal;
    }],
    execute: function () {
      cclegacy._RF.push({}, "d86c2Z/IndCaJzm6E5yhBjC", "FreeSpinsFeature", undefined);
      /** Scatters start a round of free spins. More scatters during the round add more spins. */
      var FreeSpinsFeature = exports('FreeSpinsFeature', /*#__PURE__*/function (_SlotFeature) {
        _inheritsLoose(FreeSpinsFeature, _SlotFeature);
        function FreeSpinsFeature(machine) {
          var _this;
          _this = _SlotFeature.call(this) || this;
          /** One of the numbers below changed. */
          _this.changed = new Signal();
          _this.settings = void 0;
          _this.scatterSymbol = void 0;
          _this.spinsLeft = 0;
          _this.wonInRound = 0;
          /** Free spins are played with the bet that won them. */
          _this.roundLineBet = 0;
          if (!machine.freeSpins) {
            throw new Error('The machine file has no freeSpins settings.');
          }
          _this.settings = machine.freeSpins;
          _this.scatterSymbol = machine.indexOfKind(SymbolKind.Scatter);
          return _this;
        }

        /** Free spins that have not been played yet. */
        var _proto = FreeSpinsFeature.prototype;
        _proto.onSpinRequested = function onSpinRequested(context) {
          if (this.spinsLeft > 0) {
            context.isFreeSpin = true;
            context.lineBet = this.roundLineBet;
          }
        };
        _proto.onSpinAccepted = function onSpinAccepted(context) {
          if (context.isFreeSpin) {
            this.spinsLeft--;
          } else {
            this.wonInRound = 0;
          }
          this.changed.emit();
        };
        _proto.onOutcomeDecided = function onOutcomeDecided(context) {
          if (context.isFreeSpin) {
            context.outcome.multiplier = this.settings.winMultiplier;
          }
        };
        _proto.onWinPaid = function onWinPaid(context) {
          if (context.isFreeSpin) {
            this.wonInRound += context.outcome.totalWin;
          }
          var wonSpins = this.spinsFor(context.outcome.grid.positionsOf(this.scatterSymbol).length);
          if (wonSpins > 0) {
            this.roundLineBet = context.lineBet;
            this.spinsLeft += wonSpins;
          }
          if (this.spinsLeft > 0) {
            context.spinAgain = true;
          }
          this.changed.emit();
        }

        /** The spins for this many scatters: the best award that is reached, or 0. */;
        _proto.spinsFor = function spinsFor(scatters) {
          var reached = this.settings.awards.filter(function (award) {
            return scatters >= award.scatters;
          });
          return reached.reduce(function (best, award) {
            return Math.max(best, award.spins);
          }, 0);
        };
        _createClass(FreeSpinsFeature, [{
          key: "remaining",
          get: function get() {
            return this.spinsLeft;
          }

          /** What the round has won so far. It keeps its value until the next paid spin. */
        }, {
          key: "roundWin",
          get: function get() {
            return this.wonInRound;
          }
        }, {
          key: "winMultiplier",
          get: function get() {
            return this.settings.winMultiplier;
          }
        }]);
        return FreeSpinsFeature;
      }(SlotFeature));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FreeSpinsLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './creditText.ts', './SlotPart.ts', './FreeSpinsAddOn.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, formatCredits, SlotPart, FreeSpinsAddOn;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
    }, function (module) {
      formatCredits = module.formatCredits;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      FreeSpinsAddOn = module.FreeSpinsAddOn;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "0bcafV9LiFDJ4GOl9HNZb0u", "FreeSpinsLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows how many free spins are left, and what they won in the end. */
      var FreeSpinsLabel = exports('FreeSpinsLabel', (_dec = ccclass('FreeSpinsLabel'), _dec2 = property(FreeSpinsAddOn), _dec3 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(FreeSpinsLabel, _SlotPart);
        function FreeSpinsLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "freeSpins", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "label", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FreeSpinsLabel.prototype;
        _proto.connect = function connect() {
          var _this$freeSpins$featu;
          (_this$freeSpins$featu = this.freeSpins.feature) == null || _this$freeSpins$featu.changed.on(this.refresh, this);
          this.refresh();
        };
        _proto.disconnect = function disconnect() {
          var _this$freeSpins$featu2;
          (_this$freeSpins$featu2 = this.freeSpins.feature) == null || _this$freeSpins$featu2.changed.off(this);
        };
        _proto.refresh = function refresh() {
          this.label.string = this.describe();
        };
        _proto.describe = function describe() {
          var feature = this.freeSpins.feature;
          if (!feature) {
            return '';
          }
          if (feature.remaining > 0) {
            return "FREE SPINS LEFT: " + feature.remaining + "   ALL WINS x" + feature.winMultiplier;
          }
          return feature.roundWin > 0 ? "FREE SPINS WON " + formatCredits(feature.roundWin) : '';
        };
        return FreeSpinsLabel;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "freeSpins", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameSession.ts", ['cc', './Bet.ts', './Wallet.ts'], function (exports) {
  var cclegacy, Bet, Wallet;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      Bet = module.Bet;
    }, function (module) {
      Wallet = module.Wallet;
    }],
    execute: function () {
      cclegacy._RF.push({}, "7650efKyLVKz6GL6d1Bnx/W", "GameSession", undefined);

      /** One player at one machine: the credits and the chosen bet. */
      var GameSession = exports('GameSession', function GameSession(machine) {
        this.wallet = void 0;
        this.bet = void 0;
        this.machine = machine;
        this.wallet = new Wallet(machine.startBalance);
        this.bet = new Bet(machine);
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JackpotAddOn.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './JackpotFeature.ts', './SlotPart.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, warn, JackpotFeature, SlotPart;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      warn = module.warn;
    }, function (module) {
      JackpotFeature = module.JackpotFeature;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _class;
      cclegacy._RF.push({}, "69582QpGjpP86EFPXLbXM0f", "JackpotAddOn", undefined);
      var ccclass = _decorator.ccclass,
        executionOrder = _decorator.executionOrder;

      /** Switches on jackpots. The settings are under "jackpot" in the machine file. */
      var JackpotAddOn = exports('JackpotAddOn', (_dec = ccclass('JackpotAddOn'), _dec2 = executionOrder(-50), _dec(_class = _dec2(_class = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(JackpotAddOn, _SlotPart);
        function JackpotAddOn() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          /** The rules and values, or null when the machine file has no settings for them. */
          _this.feature = null;
          return _this;
        }
        var _proto = JackpotAddOn.prototype;
        _proto.connect = function connect() {
          if (!this.machine.definition.jackpot) {
            warn("SlotKit: \"" + this.node.name + "\" does nothing, because the machine file has no jackpot settings.");
            return;
          }
          this.feature = new JackpotFeature(this.machine.definition);
          this.machine.addFeature(this.feature);
        };
        _proto.disconnect = function disconnect() {};
        return JackpotAddOn;
      }(SlotPart)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JackpotFeature.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotFeature.ts', './Signal.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, SlotFeature, Signal;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SlotFeature = module.SlotFeature;
    }, function (module) {
      Signal = module.Signal;
    }],
    execute: function () {
      cclegacy._RF.push({}, "46ccej9t19LmI9mduc6vdsp", "JackpotFeature", undefined);
      var HUNDREDTHS_PER_CREDIT = 100;

      /** One jackpot, for example Mini or Grand. */

      /** Jackpots that grow with every bet until enough jackpot symbols land. */
      var JackpotFeature = exports('JackpotFeature', /*#__PURE__*/function (_SlotFeature) {
        _inheritsLoose(JackpotFeature, _SlotFeature);
        function JackpotFeature(machine) {
          var _this;
          _this = _SlotFeature.call(this) || this;
          /** One or more jackpots have a new value. */
          _this.changed = new Signal();
          _this.settings = void 0;
          /** Small bets add less than one credit, so the values are kept in hundredths of a credit. */
          _this.hundredths = void 0;
          if (!machine.jackpot) {
            throw new Error('The machine file has no jackpot settings.');
          }
          _this.settings = machine.jackpot;
          _this.hundredths = machine.jackpot.tiers.map(function (tier) {
            return tier.startValue * HUNDREDTHS_PER_CREDIT;
          });
          return _this;
        }
        var _proto = JackpotFeature.prototype;
        /** The jackpot's value in whole credits. */
        _proto.valueOfTier = function valueOfTier(tierIndex) {
          return Math.floor(this.hundredths[tierIndex] / HUNDREDTHS_PER_CREDIT);
        };
        _proto.onSpinAccepted = function onSpinAccepted(context) {
          var _this2 = this;
          if (context.isFreeSpin) {
            return;
          }
          this.settings.tiers.forEach(function (tier, tierIndex) {
            // One percent of a credit is exactly one hundredth, so no conversion is needed
            var share = context.totalBet * tier.contributionPercent;
            _this2.hundredths[tierIndex] += Math.floor(share + 0.5);
          });
          this.changed.emit();
        };
        _proto.onOutcomeDecided = function onOutcomeDecided(context) {
          var positions = context.outcome.grid.positionsOf(this.settings.symbol);
          var tierIndex = this.findWonTier(positions.length);
          if (tierIndex < 0) {
            return;
          }
          var tier = this.settings.tiers[tierIndex];
          context.outcome.extraWins.push({
            name: tier.name,
            amount: this.valueOfTier(tierIndex),
            positions: positions,
            isSurprise: false
          });
          this.hundredths[tierIndex] = tier.startValue * HUNDREDTHS_PER_CREDIT;
        }

        // The label may only drop back once the player has seen the win
        ;

        _proto.onWinPaid = function onWinPaid(_context) {
          this.changed.emit();
        }

        /** The tier that needs the most symbols of those that are reached, or -1. */;
        _proto.findWonTier = function findWonTier(symbolCount) {
          var _this3 = this;
          var best = -1;
          this.settings.tiers.forEach(function (tier, tierIndex) {
            var isBetter = best < 0 || tier.symbolCount > _this3.settings.tiers[best].symbolCount;
            if (symbolCount >= tier.symbolCount && isBetter) {
              best = tierIndex;
            }
          });
          return best;
        };
        _createClass(JackpotFeature, [{
          key: "order",
          get: function get() {
            return 20;
          }
        }, {
          key: "tiers",
          get: function get() {
            return this.settings.tiers;
          }
        }]);
        return JackpotFeature;
      }(SlotFeature));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JackpotLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './creditText.ts', './SlotPart.ts', './JackpotAddOn.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, CCInteger, Label, formatCredits, SlotPart, JackpotAddOn;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      CCInteger = module.CCInteger;
      Label = module.Label;
    }, function (module) {
      formatCredits = module.formatCredits;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      JackpotAddOn = module.JackpotAddOn;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "fcacf+SqMRBuKsLJbU0WHM7", "JackpotLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the name and the value of one jackpot. */
      var JackpotLabel = exports('JackpotLabel', (_dec = ccclass('JackpotLabel'), _dec2 = property(JackpotAddOn), _dec3 = property({
        type: CCInteger,
        min: 0,
        tooltip: 'Which jackpot of the machine file; 0 is the first'
      }), _dec4 = property(Label), _dec5 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(JackpotLabel, _SlotPart);
        function JackpotLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "jackpot", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tierIndex", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "nameText", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "valueText", _descriptor4, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = JackpotLabel.prototype;
        _proto.connect = function connect() {
          var feature = this.jackpot.feature;
          if (!feature) {
            return;
          }
          this.nameText.string = feature.tiers[this.tierIndex].name;
          feature.changed.on(this.refresh, this);
          this.refresh();
        };
        _proto.disconnect = function disconnect() {
          var _this$jackpot$feature;
          (_this$jackpot$feature = this.jackpot.feature) == null || _this$jackpot$feature.changed.off(this);
        };
        _proto.refresh = function refresh() {
          this.valueText.string = formatCredits(this.jackpot.feature.valueOfTier(this.tierIndex));
        };
        return JackpotLabel;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "jackpot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "tierIndex", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "nameText", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "valueText", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LuckySpinAddOn.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts', './LuckySpinFeature.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, SlotPart, LuckySpinFeature;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      LuckySpinFeature = module.LuckySpinFeature;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "f78eehvTztIZ7WmkFK//euk", "LuckySpinAddOn", undefined);
      var ccclass = _decorator.ccclass;

      /** Put this on a node under a Slot Machine to switch the lucky spins on. */
      var LuckySpinAddOn = exports('LuckySpinAddOn', (_dec = ccclass('LuckySpinAddOn'), _dec(_class = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(LuckySpinAddOn, _SlotPart);
        function LuckySpinAddOn() {
          return _SlotPart.apply(this, arguments) || this;
        }
        var _proto = LuckySpinAddOn.prototype;
        _proto.connect = function connect() {
          this.machine.addFeature(new LuckySpinFeature());
        };
        _proto.disconnect = function disconnect() {};
        return LuckySpinAddOn;
      }(SlotPart)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LuckySpinFeature.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotFeature.ts'], function (exports) {
  var _inheritsLoose, cclegacy, SlotFeature;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SlotFeature = module.SlotFeature;
    }],
    execute: function () {
      cclegacy._RF.push({}, "38a39+5j2dDXKVIgdYJNI7d", "LuckySpinFeature", undefined);
      var SPINS_BETWEEN_LUCKY_SPINS = 10;

      /** The rules of an example add-on: every tenth paid spin pays double. */
      var LuckySpinFeature = exports('LuckySpinFeature', /*#__PURE__*/function (_SlotFeature) {
        _inheritsLoose(LuckySpinFeature, _SlotFeature);
        function LuckySpinFeature() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotFeature.call.apply(_SlotFeature, [this].concat(args)) || this;
          _this.paidSpins = 0;
          return _this;
        }
        var _proto = LuckySpinFeature.prototype;
        _proto.onSpinAccepted = function onSpinAccepted(context) {
          if (!context.isFreeSpin) {
            this.paidSpins++;
          }
        };
        _proto.onOutcomeDecided = function onOutcomeDecided(context) {
          if (!context.isFreeSpin && this.paidSpins % SPINS_BETWEEN_LUCKY_SPINS === 0) {
            context.outcome.multiplier *= 2;
          }
        };
        return LuckySpinFeature;
      }(SlotFeature));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MachineData.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1202eUWtFJACYMoy4G8vB4P", "MachineData", undefined); // These interfaces have exactly the shape of a machine file (JSON).
      // Game code should use MachineDefinition instead: it is checked and easier to work with.
      /** Everything written in a machine file. */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MachineDefinition.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1354ec1S4NP6KyJUnKPifcJ", "MachineDefinition", undefined);
      /** How big a win is compared to the bet. */
      var WinLevel = exports('WinLevel', /*#__PURE__*/function (WinLevel) {
        WinLevel[WinLevel["None"] = 0] = "None";
        WinLevel[WinLevel["Normal"] = 1] = "Normal";
        WinLevel[WinLevel["Big"] = 2] = "Big";
        WinLevel[WinLevel["Mega"] = 3] = "Mega";
        WinLevel[WinLevel["Epic"] = 4] = "Epic";
        return WinLevel;
      }({}));

      /**
       * A machine that has been checked and is ready to play. readMachine creates it from a machine file.
       * Symbols are used by their index in symbols, because comparing numbers is faster than comparing names.
       */
      var MachineDefinition = exports('MachineDefinition', /*#__PURE__*/function () {
        function MachineDefinition() {
          this.name = '';
          this.reels = 0;
          this.rows = 0;
          this.symbols = [];
          /** One strip of symbol indices per reel. A reel shows `rows` symbols in a row from its strip. */
          this.reelStrips = [];
          /** For each payline, the row it crosses on each reel. Row 0 is the top row. */
          this.paylines = [];
          this.lineBets = [];
          this.defaultLineBetIndex = 0;
          this.startBalance = 0;
          // A win of this many total bets counts as big, mega or epic
          this.bigWinMultiplier = 0;
          this.megaWinMultiplier = 0;
          this.epicWinMultiplier = 0;
          // Add-on settings; null when the machine file does not have them
          this.freeSpins = null;
          this.jackpot = null;
          this.pickBonus = null;
        }
        var _proto = MachineDefinition.prototype;
        /** The index of the symbol with this id, or -1. */
        _proto.indexOfSymbol = function indexOfSymbol(id) {
          return this.symbols.findIndex(function (symbol) {
            return symbol.id === id;
          });
        }

        /** The index of the first symbol of this kind, or -1. */;
        _proto.indexOfKind = function indexOfKind(kind) {
          return this.symbols.findIndex(function (symbol) {
            return symbol.kind === kind;
          });
        };
        _proto.winLevelOf = function winLevelOf(win, totalBet) {
          if (win <= 0) {
            return WinLevel.None;
          }
          if (win >= totalBet * this.epicWinMultiplier) {
            return WinLevel.Epic;
          }
          if (win >= totalBet * this.megaWinMultiplier) {
            return WinLevel.Mega;
          }
          return win >= totalBet * this.bigWinMultiplier ? WinLevel.Big : WinLevel.Normal;
        };
        return MachineDefinition;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MachineReader.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AddOnSettingsReader.ts', './MachineDefinition.ts', './SymbolDefinition.ts', './SymbolLookup.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, AddOnSettingsReader, MachineDefinition, SymbolDefinition, SymbolKind, SymbolLookup;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      AddOnSettingsReader = module.AddOnSettingsReader;
    }, function (module) {
      MachineDefinition = module.MachineDefinition;
    }, function (module) {
      SymbolDefinition = module.SymbolDefinition;
      SymbolKind = module.SymbolKind;
    }, function (module) {
      SymbolLookup = module.SymbolLookup;
    }],
    execute: function () {
      exports('readMachine', readMachine);
      cclegacy._RF.push({}, "1d2d4njqJNB4akY1cq0mAfW", "MachineReader", undefined);
      var SUPPORTED_FORMAT_VERSION = exports('SUPPORTED_FORMAT_VERSION', 1);
      /**
       * Turns the data of a machine file into a MachineDefinition.
       * It reports every mistake it finds in plain words, so a file can be fixed in one go.
       */
      function readMachine(data) {
        return new MachineReader().read(data);
      }
      var MachineReader = /*#__PURE__*/function () {
        function MachineReader() {
          this.problems = [];
          this.machine = new MachineDefinition();
          this.symbols = new SymbolLookup(this.problems);
        }
        var _proto = MachineReader.prototype;
        _proto.read = function read(data) {
          if (this.canRead(data)) {
            this.readSymbols(data);
            this.readReelStrips(data);
            this.readPaylines(data);
            this.readBets(data);
            this.readWinLevels(data);
            new AddOnSettingsReader(data, this.machine, this.symbols, this.problems).readEverything();
          }
          return {
            machine: this.problems.length === 0 ? this.machine : null,
            problems: this.problems
          };
        };
        _proto.canRead = function canRead(data) {
          if (!data) {
            this.problems.push('The machine file is empty.');
            return false;
          }
          if (data.formatVersion !== SUPPORTED_FORMAT_VERSION) {
            this.problems.push("formatVersion is " + data.formatVersion + ", but this SlotKit reads version " + SUPPORTED_FORMAT_VERSION + ".");
            return false;
          }
          if (!(data.reels >= 1 && data.rows >= 1)) {
            this.problems.push('The machine needs at least 1 reel and 1 row.');
            return false;
          }
          this.machine.name = data.name;
          this.machine.reels = data.reels;
          this.machine.rows = data.rows;
          return true;
        };
        _proto.readSymbols = function readSymbols(data) {
          var _data$symbols,
            _this = this;
          var symbols = (_data$symbols = data.symbols) != null ? _data$symbols : [];
          if (symbols.length === 0) {
            this.problems.push('The machine has no symbols.');
          }
          this.machine.symbols = symbols.map(function (symbol, symbolIndex) {
            return _this.readSymbol(symbol, symbolIndex);
          });
        };
        _proto.readSymbol = function readSymbol(symbol, symbolIndex) {
          this.symbols.add(symbol.id, symbolIndex);
          var multiplierByMatches = new Map();
          for (var _iterator = _createForOfIteratorHelperLoose((_symbol$pays = symbol.pays) != null ? _symbol$pays : []), _step; !(_step = _iterator()).done;) {
            var _symbol$pays;
            var pay = _step.value;
            if (pay.matches >= 1 && pay.multiplier >= 1) {
              multiplierByMatches.set(pay.matches, pay.multiplier);
            } else {
              this.problems.push("Symbol \"" + symbol.id + "\" has a pay without matches or multiplier.");
            }
          }
          return new SymbolDefinition(symbol.id, this.readKind(symbol), multiplierByMatches);
        };
        _proto.readKind = function readKind(symbol) {
          switch (symbol.kind) {
            case 'regular':
              return SymbolKind.Regular;
            case 'wild':
              return SymbolKind.Wild;
            case 'scatter':
              return SymbolKind.Scatter;
            case 'special':
              return SymbolKind.Special;
            default:
              this.problems.push("Symbol \"" + symbol.id + "\" has the kind \"" + symbol.kind + "\". Use regular, wild, scatter or special.");
              return SymbolKind.Regular;
          }
        };
        _proto.readReelStrips = function readReelStrips(data) {
          var _data$reelStrips,
            _this2 = this;
          var strips = (_data$reelStrips = data.reelStrips) != null ? _data$reelStrips : [];
          if (strips.length !== data.reels) {
            this.problems.push("The machine has " + data.reels + " reels, but reelStrips has " + strips.length + ".");
          }
          this.machine.reelStrips = strips.map(function (strip, reel) {
            var _strip$symbols;
            var symbolIds = (_strip$symbols = strip.symbols) != null ? _strip$symbols : [];
            if (symbolIds.length < data.rows) {
              _this2.problems.push("Reel " + (reel + 1) + " has " + symbolIds.length + " symbols, but needs at least " + data.rows + ", one for each row.");
            }
            return symbolIds.map(function (symbolId) {
              return _this2.symbols.find(symbolId, "Reel " + (reel + 1));
            });
          });
        };
        _proto.readPaylines = function readPaylines(data) {
          var _data$paylines,
            _this3 = this;
          var paylines = (_data$paylines = data.paylines) != null ? _data$paylines : [];
          if (paylines.length === 0) {
            this.problems.push('The machine has no paylines.');
          }
          this.machine.paylines = paylines.map(function (payline) {
            var _payline$rows;
            return (_payline$rows = payline.rows) != null ? _payline$rows : [];
          });
          this.machine.paylines.forEach(function (rows, lineIndex) {
            if (rows.length !== data.reels) {
              _this3.problems.push("Payline " + (lineIndex + 1) + " has " + rows.length + " rows, but needs " + data.reels + ", one for each reel.");
            }
            for (var _iterator2 = _createForOfIteratorHelperLoose(rows.filter(function (lineRow) {
                return lineRow < 0 || lineRow >= data.rows;
              })), _step2; !(_step2 = _iterator2()).done;) {
              var row = _step2.value;
              _this3.problems.push("Payline " + (lineIndex + 1) + " uses row " + row + ". Rows go from 0 (top) to " + (data.rows - 1) + ".");
            }
          });
        };
        _proto.readBets = function readBets(data) {
          var _data$lineBets;
          this.machine.lineBets = (_data$lineBets = data.lineBets) != null ? _data$lineBets : [];
          this.machine.startBalance = data.startBalance;
          if (this.machine.lineBets.length === 0) {
            this.problems.push('The machine has no lineBets.');
            return;
          }
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.machine.lineBets.filter(function (bet) {
              return bet < 1;
            })), _step3; !(_step3 = _iterator3()).done;) {
            var lineBet = _step3.value;
            this.problems.push("The line bet " + lineBet + " must be 1 or more.");
          }
          this.machine.defaultLineBetIndex = this.machine.lineBets.indexOf(data.defaultLineBet);
          if (this.machine.defaultLineBetIndex < 0) {
            this.problems.push("defaultLineBet is " + data.defaultLineBet + ", which is not one of the lineBets.");
          }
        };
        _proto.readWinLevels = function readWinLevels(data) {
          var levels = data.winLevels;
          if (!levels || levels.big < 1 || levels.mega <= levels.big || levels.epic <= levels.mega) {
            this.problems.push('winLevels needs big, mega and epic, each larger than the one before.');
            return;
          }
          this.machine.bigWinMultiplier = levels.big;
          this.machine.megaWinMultiplier = levels.mega;
          this.machine.epicWinMultiplier = levels.epic;
        };
        return MachineReader;
      }();
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./LuckySpinAddOn.ts', './LuckySpinFeature.ts', './FreeSpinsAddOn.ts', './FreeSpinsLabel.ts', './JackpotAddOn.ts', './JackpotLabel.ts', './PickBonusAddOn.ts', './PickBonusView.ts', './PickBox.ts', './BalanceLabel.ts', './BetSelector.ts', './MessageLabel.ts', './SpinButton.ts', './WinLabel.ts', './creditText.ts', './SlotEvents.ts', './SlotMachine.ts', './SlotPart.ts', './SymbolArt.ts', './WinStep.ts', './DrumReelView.ts', './FlatReelView.ts', './ReelMotion.ts', './ReelView.ts', './SymbolView.ts', './PaylineView.ts', './SlotSounds.ts', './WinPresenter.ts', './Signal.ts', './FreeSpinsFeature.ts', './JackpotFeature.ts', './PickBonusFeature.ts', './StandardFeatures.ts', './PayoutSimulator.ts', './SlotFeature.ts', './SpinContext.ts', './SpinFlow.ts', './AddOnSettingsReader.ts', './MachineData.ts', './MachineDefinition.ts', './MachineReader.ts', './SymbolDefinition.ts', './SymbolLookup.ts', './Bet.ts', './GameSession.ts', './Wallet.ts', './Random.ts', './SpinEngine.ts', './SpinOutcome.ts', './SymbolGrid.ts', './WinRules.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/MessageLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './MachineDefinition.ts', './SlotPart.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, WinLevel, SlotPart;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
    }, function (module) {
      WinLevel = module.WinLevel;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "35518MYF81MdYxk+aQP58BZ", "MessageLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** One line of text that tells the player what is going on. */
      var MessageLabel = exports('MessageLabel', (_dec = ccclass('MessageLabel'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(MessageLabel, _SlotPart);
        function MessageLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "messageText", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "beforeFirstSpin", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "whileSpinning", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "withoutWin", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "normalWin", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bigWin", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "megaWin", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "epicWin", _descriptor8, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = MessageLabel.prototype;
        _proto.connect = function connect() {
          var _this2 = this;
          this.machine.spinStarted.on(function () {
            return _this2.showMessage(_this2.whileSpinning);
          }, this);
          this.machine.spinRefused.on(this.showMessage, this);
          this.machine.winPaid.on(this.onWinPaid, this);
          this.showMessage(this.beforeFirstSpin);
        };
        _proto.disconnect = function disconnect() {
          this.machine.spinStarted.off(this);
          this.machine.spinRefused.off(this);
          this.machine.winPaid.off(this);
        };
        _proto.onWinPaid = function onWinPaid(context) {
          var _context$outcome = context.outcome,
            visibleWin = _context$outcome.visibleWin,
            totalBet = _context$outcome.totalBet;
          this.showMessage(this.messageFor(this.machine.definition.winLevelOf(visibleWin, totalBet)));
        };
        _proto.messageFor = function messageFor(level) {
          switch (level) {
            case WinLevel.Epic:
              return this.epicWin;
            case WinLevel.Mega:
              return this.megaWin;
            case WinLevel.Big:
              return this.bigWin;
            case WinLevel.Normal:
              return this.normalWin;
            default:
              return this.withoutWin;
          }
        };
        _proto.showMessage = function showMessage(message) {
          this.messageText.string = message;
        };
        return MessageLabel;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "messageText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "beforeFirstSpin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'PRESS SPIN TO PLAY';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "whileSpinning", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'GOOD LUCK!';
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "withoutWin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "normalWin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'YOU WIN!';
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "bigWin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'BIG WIN!';
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "megaWin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'MEGA WIN!';
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "epicWin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'EPIC WIN!';
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PaylineView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Graphics, Camera, UITransform, Vec3, SlotPart;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Graphics = module.Graphics;
      Camera = module.Camera;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "f0f74szR8pK85jSD9Yka/iQ", "PaylineView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Draws a line through winning symbols. WinPresenter tells it which ones. */
      var PaylineView = exports('PaylineView', (_dec = ccclass('PaylineView'), _dec2 = property({
        type: Graphics,
        tooltip: 'Set the color and the width of the line on this component'
      }), _dec3 = property({
        type: Camera,
        tooltip: 'Only for 3D reels with a perspective camera: that camera'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(PaylineView, _SlotPart);
        function PaylineView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "line", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "perspectiveCamera", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = PaylineView.prototype;
        _proto.showLine = function showLine(positions) {
          var _this2 = this;
          this.line.clear();
          positions.forEach(function (position, pointIndex) {
            var point = _this2.pointOf(_this2.machine.symbolAt(position).node.worldPosition);
            if (pointIndex === 0) {
              _this2.line.moveTo(point.x, point.y);
            } else {
              _this2.line.lineTo(point.x, point.y);
            }
          });
          this.line.stroke();
        };
        _proto.hide = function hide() {
          this.line.clear();
        };
        _proto.connect = function connect() {
          this.hide();
        };
        _proto.disconnect = function disconnect() {};
        _proto.pointOf = function pointOf(symbolPosition) {
          var point = symbolPosition.clone();
          if (this.perspectiveCamera) {
            this.moveToScreenPlane(point, this.perspectiveCamera.node.worldPosition);
          }
          return this.line.getComponent(UITransform).convertToNodeSpaceAR(point);
        }

        // A symbol that is further away looks closer to the middle of the screen.
        // This finds the point at depth 0, where the line is, that looks the same to the camera.
        ;

        _proto.moveToScreenPlane = function moveToScreenPlane(point, cameraPosition) {
          var share = cameraPosition.z / (cameraPosition.z - point.z);
          Vec3.lerp(point, cameraPosition, point, share);
        };
        return PaylineView;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "line", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "perspectiveCamera", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PayoutSimulator.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './StandardFeatures.ts', './GameSession.ts', './Random.ts', './SpinEngine.ts', './SpinFlow.ts'], function (exports) {
  var _createClass, cclegacy, addStandardFeatures, GameSession, SeededRandom, SpinEngine, SpinFlow;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      addStandardFeatures = module.addStandardFeatures;
    }, function (module) {
      GameSession = module.GameSession;
    }, function (module) {
      SeededRandom = module.SeededRandom;
    }, function (module) {
      SpinEngine = module.SpinEngine;
    }, function (module) {
      SpinFlow = module.SpinFlow;
    }],
    execute: function () {
      exports('simulatePayout', simulatePayout);
      cclegacy._RF.push({}, "b401bHDgldPO6V1GGiJFKWq", "PayoutSimulator", undefined);

      // More credits than any test needs, but small enough to be exact in JavaScript
      var PLENTY_OF_CREDITS = 1000000000000000;

      /** What many spins paid back. */
      var PayoutReport = exports('PayoutReport', /*#__PURE__*/function () {
        function PayoutReport() {
          this.paidSpins = 0;
          this.freeSpins = 0;
          this.winningSpins = 0;
          this.wagered = 0;
          this.returned = 0;
        }
        _createClass(PayoutReport, [{
          key: "returnPercent",
          get: /** How much of all bets the machine gives back, in percent. Slot games call this RTP. */
          function get() {
            return this.wagered === 0 ? 0 : 100 * this.returned / this.wagered;
          }

          /** How many of the paid spins win something, in percent. */
        }, {
          key: "hitPercent",
          get: function get() {
            return this.paidSpins === 0 ? 0 : 100 * this.winningSpins / this.paidSpins;
          }
        }]);
        return PayoutReport;
      }());

      /** Plays many spins without graphics to measure what a machine pays back. */
      function simulatePayout(machine, paidSpins, seed, lineBetIndex) {
        var session = new GameSession(machine);
        session.bet.select(lineBetIndex);
        session.wallet.add(PLENTY_OF_CREDITS);
        var random = new SeededRandom(seed);
        var flow = new SpinFlow(session, new SpinEngine(machine, random));
        addStandardFeatures(flow.features, machine, random);
        var report = new PayoutReport();
        var spinAgain = false;
        while (report.paidSpins < paidSpins || spinAgain) {
          var context = flow.requestSpin();
          if (!context) {
            break;
          }
          count(context, report);
          flow.payWin();
          spinAgain = context.spinAgain;
          flow.finish();
        }
        return report;
      }
      function count(context, report) {
        report.returned += context.outcome.totalWin;
        if (context.isFreeSpin) {
          report.freeSpins++;
          return;
        }
        report.paidSpins++;
        report.wagered += context.totalBet;
        if (context.outcome.totalWin > 0) {
          report.winningSpins++;
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PickBonusAddOn.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './PickBonusFeature.ts', './SlotPart.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, warn, PickBonusFeature, SlotPart;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      warn = module.warn;
    }, function (module) {
      PickBonusFeature = module.PickBonusFeature;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _class;
      cclegacy._RF.push({}, "7605bo1+NtHnILNjRXqKx9Y", "PickBonusAddOn", undefined);
      var ccclass = _decorator.ccclass,
        executionOrder = _decorator.executionOrder;

      /** Switches on the bonus game where the player opens boxes. The settings are under "pickBonus" in the machine file. */
      var PickBonusAddOn = exports('PickBonusAddOn', (_dec = ccclass('PickBonusAddOn'), _dec2 = executionOrder(-50), _dec(_class = _dec2(_class = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(PickBonusAddOn, _SlotPart);
        function PickBonusAddOn() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          /** The rules and values, or null when the machine file has no settings for them. */
          _this.feature = null;
          return _this;
        }
        var _proto = PickBonusAddOn.prototype;
        _proto.connect = function connect() {
          if (!this.machine.definition.pickBonus) {
            warn("SlotKit: \"" + this.node.name + "\" does nothing, because the machine file has no pickBonus settings.");
            return;
          }
          this.feature = new PickBonusFeature(this.machine.definition, this.machine.random);
          this.machine.addFeature(this.feature);
        };
        _proto.disconnect = function disconnect() {};
        return PickBonusAddOn;
      }(SlotPart)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PickBonusFeature.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotFeature.ts'], function (exports) {
  var _createClass, _inheritsLoose, _createForOfIteratorHelperLoose, cclegacy, SlotFeature;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SlotFeature = module.SlotFeature;
    }],
    execute: function () {
      cclegacy._RF.push({}, "b1930p0U+BPZqb3GVd9pPEB", "PickBonusFeature", undefined);
      var PICK_BONUS_WIN_NAME = exports('PICK_BONUS_WIN_NAME', 'Bonus');

      /** A prize that can be in a box. A higher weight makes it more common. */

      /**
       * One round of the bonus game. The prizes are decided before it starts: the first box the player
       * opens holds the first prize, whichever box that is. So the choice is fun, but it cannot change the odds.
       */
      var PickBonusRound = exports('PickBonusRound', /*#__PURE__*/function () {
        function PickBonusRound(prizes, /** How many boxes the player may open. */
        picks) {
          this.prizes = prizes;
          this.picks = picks;
        }
        var _proto = PickBonusRound.prototype;
        /** The credits in the box that is opened first (0), second (1) and so on. */
        _proto.prizeOfPick = function prizeOfPick(pickIndex) {
          return this.prizes[pickIndex];
        }

        /** What the whole round pays. */;
        _createClass(PickBonusRound, [{
          key: "boxes",
          get: function get() {
            return this.prizes.length;
          }
        }, {
          key: "totalPrize",
          get: function get() {
            return this.prizes.slice(0, this.picks).reduce(function (total, prize) {
              return total + prize;
            }, 0);
          }
        }]);
        return PickBonusRound;
      }());

      /** The trigger symbol on every trigger reel opens a game where the player picks boxes. */
      var PickBonusFeature = exports('PickBonusFeature', /*#__PURE__*/function (_SlotFeature) {
        _inheritsLoose(PickBonusFeature, _SlotFeature);
        function PickBonusFeature(machine, random) {
          var _this;
          _this = _SlotFeature.call(this) || this;
          _this.settings = void 0;
          _this.openRound = null;
          _this.random = random;
          if (!machine.pickBonus) {
            throw new Error('The machine file has no pickBonus settings.');
          }
          _this.settings = machine.pickBonus;
          return _this;
        }

        /** The round that this spin opened, or null. */
        var _proto2 = PickBonusFeature.prototype;
        _proto2.onOutcomeDecided = function onOutcomeDecided(context) {
          this.openRound = null;
          var positions = context.outcome.grid.positionsOf(this.settings.triggerSymbol);
          if (!this.coversEveryTriggerReel(positions)) {
            return;
          }
          this.openRound = this.drawRound(context.outcome.totalBet);
          var amount = this.openRound.totalPrize;
          context.outcome.extraWins.push({
            name: PICK_BONUS_WIN_NAME,
            amount: amount,
            positions: positions,
            isSurprise: true
          });
        };
        _proto2.coversEveryTriggerReel = function coversEveryTriggerReel(positions) {
          return this.settings.triggerReels.every(function (reel) {
            return positions.some(function (position) {
              return position.reel === reel;
            });
          });
        };
        _proto2.drawRound = function drawRound(totalBet) {
          var prizes = [];
          for (var boxIndex = 0; boxIndex < this.settings.boxes; boxIndex++) {
            prizes.push(this.drawPrize().totalBets * totalBet);
          }
          return new PickBonusRound(prizes, this.settings.picks);
        }

        // Think of a line where each prize takes as much space as its weight. A random point picks the prize.
        ;

        _proto2.drawPrize = function drawPrize() {
          var prizes = this.settings.prizes;
          var totalWeight = prizes.reduce(function (total, prize) {
            return total + prize.weight;
          }, 0);
          var point = this.random.next(totalWeight);
          for (var _iterator = _createForOfIteratorHelperLoose(prizes), _step; !(_step = _iterator()).done;) {
            var prize = _step.value;
            if (point < prize.weight) {
              return prize;
            }
            point -= prize.weight;
          }
          return prizes[prizes.length - 1];
        };
        _createClass(PickBonusFeature, [{
          key: "round",
          get: function get() {
            return this.openRound;
          }
        }, {
          key: "order",
          get: function get() {
            return 10;
          }
        }]);
        return PickBonusFeature;
      }(SlotFeature));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PickBonusView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './creditText.ts', './SlotPart.ts', './WinStep.ts', './PickBonusAddOn.ts', './PickBox.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _asyncToGenerator, _regeneratorRuntime, cclegacy, _decorator, Node, Label, error, isValid, formatCredits, SlotPart, wait, PickBonusAddOn, PickBox;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Label = module.Label;
      error = module.error;
      isValid = module.isValid;
    }, function (module) {
      formatCredits = module.formatCredits;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      wait = module.wait;
    }, function (module) {
      PickBonusAddOn = module.PickBonusAddOn;
    }, function (module) {
      PickBox = module.PickBox;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "278b5LKYfVMlbx6YpFF/lbV", "PickBonusView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the bonus game and lets the player open the boxes. */
      var PickBonusView = exports('PickBonusView', (_dec = ccclass('PickBonusView'), _dec2 = property(PickBonusAddOn), _dec3 = property({
        type: Node,
        tooltip: 'The panel with the boxes. It is hidden until the bonus game starts'
      }), _dec4 = property(Label), _dec5 = property({
        type: [PickBox],
        tooltip: 'At least as many as pickBonus.boxes in the machine file'
      }), _dec6 = property({
        min: 0,
        tooltip: 'How long the result stays on the screen, in seconds'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(PickBonusView, _SlotPart);
        function PickBonusView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "pickBonus", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "panel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "titleText", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "boxes", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "secondsForResult", _descriptor5, _assertThisInitialized(_this));
          _this.order = 10;
          _this.round = null;
          _this.picksUsed = 0;
          _this.prizeSoFar = 0;
          /** Continues `show` when the player has opened the last box. */
          _this.finishPicking = function () {
            return undefined;
          };
          return _this;
        }
        var _proto = PickBonusView.prototype;
        _proto.show = /*#__PURE__*/function () {
          var _show = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_context) {
            var _this$pickBonus$featu,
              _this$pickBonus$featu2,
              _this2 = this;
            var panel;
            return _regeneratorRuntime().wrap(function _callee$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  this.round = (_this$pickBonus$featu = (_this$pickBonus$featu2 = this.pickBonus.feature) == null ? void 0 : _this$pickBonus$featu2.round) != null ? _this$pickBonus$featu : null;
                  if (this.round) {
                    _context2.next = 3;
                    break;
                  }
                  return _context2.abrupt("return");
                case 3:
                  this.openPanel(this.round);
                  _context2.next = 6;
                  return new Promise(function (resolve) {
                    return _this2.finishPicking = resolve;
                  });
                case 6:
                  if (this.isValid) {
                    _context2.next = 8;
                    break;
                  }
                  return _context2.abrupt("return");
                case 8:
                  this.showMissedPrizes(this.round);
                  this.titleText.string = "YOU WON " + formatCredits(this.prizeSoFar) + "!";
                  panel = this.panel;
                  _context2.next = 13;
                  return wait(this.machine, this.secondsForResult);
                case 13:
                  if (isValid(panel)) {
                    panel.active = false;
                  }
                case 14:
                case "end":
                  return _context2.stop();
              }
            }, _callee, this);
          }));
          function show(_x) {
            return _show.apply(this, arguments);
          }
          return show;
        }();
        _proto.connect = function connect() {
          this.panel.active = false;
          var settings = this.machine.definition.pickBonus;
          if (settings && this.boxes.length < settings.boxes) {
            error("SlotKit: \"" + this.node.name + "\" has " + this.boxes.length + " boxes, but the machine file asks for " + settings.boxes + ". " + 'The bonus game is not shown.');
            return;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(this.boxes), _step; !(_step = _iterator()).done;) {
            var box = _step.value;
            box.pressed.on(this.onBoxPressed, this);
          }
          this.machine.addWinStep(this);
        };
        _proto.disconnect = function disconnect() {
          this.machine.removeWinStep(this);
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.boxes.filter(function (existing) {
              return isValid(existing);
            })), _step2; !(_step2 = _iterator2()).done;) {
            var box = _step2.value;
            box.pressed.off(this);
          }
          this.finishPicking();
        };
        _proto.openPanel = function openPanel(round) {
          this.picksUsed = 0;
          this.prizeSoFar = 0;
          this.boxes.forEach(function (box, boxIndex) {
            box.close();
            box.node.active = boxIndex < round.boxes;
          });
          this.panel.active = true;
          this.showPicksLeft(round);
        };
        _proto.onBoxPressed = function onBoxPressed(box) {
          if (!this.round || this.picksUsed >= this.round.picks || box.isOpen) {
            return;
          }
          var prize = this.round.prizeOfPick(this.picksUsed);
          box.open(prize, true);
          this.prizeSoFar += prize;
          this.picksUsed++;
          this.showPicksLeft(this.round);
          if (this.picksUsed === this.round.picks) {
            this.finishPicking();
          }
        };
        _proto.showPicksLeft = function showPicksLeft(round) {
          var picksLeft = round.picks - this.picksUsed;
          this.titleText.string = picksLeft === 1 ? 'PICK 1 MORE BOX' : "PICK " + picksLeft + " BOXES";
        };
        _proto.showMissedPrizes = function showMissedPrizes(round) {
          var nextPrize = round.picks;
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.boxes), _step3; !(_step3 = _iterator3()).done;) {
            var box = _step3.value;
            if (box.isOpen || nextPrize >= round.boxes) {
              continue;
            }
            box.open(round.prizeOfPick(nextPrize), false);
            nextPrize++;
          }
        };
        return PickBonusView;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "pickBonus", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "panel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "titleText", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "boxes", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "secondsForResult", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PickBox.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Signal.ts', './creditText.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Button, UIOpacity, Label, Component, Signal, formatCredits;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      UIOpacity = module.UIOpacity;
      Label = module.Label;
      Component = module.Component;
    }, function (module) {
      Signal = module.Signal;
    }, function (module) {
      formatCredits = module.formatCredits;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "7cc42Qfdo5NVaQPUzUZnQt0", "PickBox", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var VISIBLE = 255;
      var OPENED_BOX = 90;
      var MISSED_PRIZE = 115;

      /** One box of the bonus game. PickBonusView decides what is inside. */
      var PickBox = exports('PickBox', (_dec = ccclass('PickBox'), _dec2 = property(Button), _dec3 = property({
        type: UIOpacity,
        tooltip: 'Makes the picture of the box fade when it is open'
      }), _dec4 = property(Label), _dec5 = property({
        type: UIOpacity,
        tooltip: 'Makes prizes that were not picked look faint'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PickBox, _Component);
        function PickBox() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "button", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "picture", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "prizeText", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "prizeOpacity", _descriptor4, _assertThisInitialized(_this));
          /** The player pressed this box. */
          _this.pressed = new Signal();
          _this.opened = false;
          return _this;
        }
        var _proto = PickBox.prototype;
        _proto.onEnable = function onEnable() {
          this.button.node.on(Button.EventType.CLICK, this.onPressed, this);
        };
        _proto.onDisable = function onDisable() {
          var _this$button$node;
          (_this$button$node = this.button.node) == null || _this$button$node.off(Button.EventType.CLICK, this.onPressed, this);
        };
        _proto.close = function close() {
          this.opened = false;
          this.button.interactable = true;
          this.picture.opacity = VISIBLE;
          this.prizeText.string = '';
        }

        /** Shows the prize. A prize the player did not pick is shown faintly. */;
        _proto.open = function open(prize, isPicked) {
          this.opened = true;
          this.button.interactable = false;
          this.picture.opacity = OPENED_BOX;
          this.prizeOpacity.opacity = isPicked ? VISIBLE : MISSED_PRIZE;
          this.prizeText.string = formatCredits(prize);
        };
        _proto.onPressed = function onPressed() {
          this.pressed.emit(this);
        };
        _createClass(PickBox, [{
          key: "isOpen",
          get: function get() {
            return this.opened;
          }
        }]);
        return PickBox;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "button", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "picture", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "prizeText", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "prizeOpacity", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Random.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "e0fd0kHBslBya1blH/pYbll", "Random", undefined);
      var VALUES_IN_UINT = 4294967296;

      /** Where every random decision comes from. Tests can replace it to get the spins they want. */

      /**
       * A small random generator (mulberry32). The same seed gives the same spins in Unity and in Cocos.
       * It is meant for play-money games only: it is not safe for games with real money.
       */
      var SeededRandom = exports('SeededRandom', /*#__PURE__*/function () {
        /** Without a seed the spins are different every time. Give a seed in tests. */
        function SeededRandom(seed) {
          if (seed === void 0) {
            seed = Math.floor(Math.random() * VALUES_IN_UINT);
          }
          this.state = void 0;
          this.state = seed >>> 0;
        }
        var _proto = SeededRandom.prototype;
        _proto.next = function next(maxExclusive) {
          return Math.floor(this.nextFraction() * maxExclusive);
        }

        // The steps of the mulberry32 algorithm. `>>> 0` keeps the numbers whole and positive, like C#'s uint.
        ;

        _proto.nextFraction = function nextFraction() {
          this.state = this.state + 0x6d2b79f5 >>> 0;
          var mixed = this.state;
          mixed = Math.imul(mixed ^ mixed >>> 15, mixed | 1);
          mixed ^= mixed + Math.imul(mixed ^ mixed >>> 7, mixed | 61);
          return ((mixed ^ mixed >>> 14) >>> 0) / VALUES_IN_UINT;
        };
        return SeededRandom;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ReelMotion.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8e066slz1VAyKYPG92HGMQA", "ReelMotion", undefined);
      var SPEED_UP_TIME = 0.2;
      var LANDING_TIME = 0.4;

      /** How far the reel goes past its stop before it settles. 1.7 is the usual value for this kind of bounce. */
      var BOUNCE = 1.70158;

      /** The landing curve starts this many times faster than its average, so the speed does not jump. */
      var LANDING_START_SPEED = 3 + BOUNCE;

      /**
       * The movement of one reel: it speeds up, turns at full speed and lands with a small bounce.
       * It only counts rows and knows nothing about graphics, so it is easy to test.
       */
      var ReelMotion = exports('ReelMotion', /*#__PURE__*/function () {
        function ReelMotion(rowsPerSecond) {
          this.speedUpRows = void 0;
          this.landingRows = void 0;
          this.time = 0;
          this.fullSpeedTime = 0;
          this.moving = false;
          this.totalRows = 0;
          this.remainingRows = 0;
          this.rowsPerSecond = rowsPerSecond;
          this.speedUpRows = rowsPerSecond * SPEED_UP_TIME / 2;
          this.landingRows = rowsPerSecond * LANDING_TIME / LANDING_START_SPEED;
        }
        var _proto = ReelMotion.prototype;
        _proto.start = function start(secondsAtFullSpeed) {
          // The reel must end exactly on a row, so the number of rows is rounded up and the time follows from it
          this.totalRows = Math.ceil(this.speedUpRows + this.rowsPerSecond * secondsAtFullSpeed + this.landingRows);
          this.fullSpeedTime = (this.totalRows - this.speedUpRows - this.landingRows) / this.rowsPerSecond;
          this.remainingRows = this.totalRows;
          this.time = 0;
          this.moving = true;
        };
        _proto.advance = function advance(seconds) {
          this.time += seconds;
          var landingStart = SPEED_UP_TIME + this.fullSpeedTime;
          if (this.time >= landingStart + LANDING_TIME) {
            this.remainingRows = 0;
            this.moving = false;
          } else if (this.time >= landingStart) {
            this.remainingRows = this.landingRows * this.rowsLeftInLanding((this.time - landingStart) / LANDING_TIME);
          } else if (this.time >= SPEED_UP_TIME) {
            this.remainingRows = this.totalRows - this.speedUpRows - this.rowsPerSecond * (this.time - SPEED_UP_TIME);
          } else {
            this.remainingRows = this.totalRows - this.speedUpRows * Math.pow(this.time / SPEED_UP_TIME, 2);
          }
        }

        // Goes from 1 to 0, but dips below 0 on the way. Animators call this curve "ease out back".
        ;

        _proto.rowsLeftInLanding = function rowsLeftInLanding(progress) {
          var remaining = 1 - progress;
          return remaining * remaining * ((BOUNCE + 1) * remaining - BOUNCE);
        };
        _createClass(ReelMotion, [{
          key: "isMoving",
          get: function get() {
            return this.moving;
          }

          /** How many rows this whole spin moves. */
        }, {
          key: "rowsInSpin",
          get: function get() {
            return this.totalRows;
          }

          /** How many rows are left. It is 0 at the end, and a little below 0 during the bounce. */
        }, {
          key: "rowsLeft",
          get: function get() {
            return this.remainingRows;
          }
        }]);
        return ReelMotion;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ReelView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Signal.ts', './ReelMotion.ts', './SymbolView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Component, Signal, ReelMotion, SymbolView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      Signal = module.Signal;
    }, function (module) {
      ReelMotion = module.ReelMotion;
    }, function (module) {
      SymbolView = module.SymbolView;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "b451dBtul5JN6gT3e7htW/k", "ReelView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** A reel needs one hidden symbol above the window and one below it. */
      var SPARE_SYMBOLS = exports('SPARE_SYMBOLS', 2);

      /**
       * One reel. This base class turns the strip and stops it at the right symbol.
       * FlatReelView and DrumReelView only decide where each symbol is placed.
       */
      var ReelView = exports('ReelView', (_dec = ccclass('ReelView'), _dec2 = property({
        type: [SymbolView],
        tooltip: 'One for each row, and 2 spare ones'
      }), _dec3 = property({
        min: 1
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ReelView, _Component);
        function ReelView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "symbolViews", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rowsPerSecond", _descriptor2, _assertThisInitialized(_this));
          /** The reel has stopped. Gives the number of the reel. */
          _this.stopped = new Signal();
          _this.reelIndex = 0;
          _this.strip = [];
          _this.pictures = [];
          _this.motion = null;
          _this.previousStop = 0;
          _this.stop = 0;
          /** The strip position that each view shows now, so a picture only changes when it has to. */
          _this.shownPositions = [];
          return _this;
        }
        var _proto = ReelView.prototype;
        _proto.update = function update(seconds) {
          var _this$motion;
          if ((_this$motion = this.motion) != null && _this$motion.isMoving) {
            this.turn(this.motion, seconds);
          }
        }

        /** Gives the reel its strip and shows it at this stop. Pictures are in the order of the symbols. */;
        _proto.load = function load(reelIndex, strip, pictures, startStop) {
          this.reelIndex = reelIndex;
          this.strip = strip;
          this.pictures = pictures;
          this.stop = startStop;
          this.motion = new ReelMotion(this.rowsPerSecond);
          this.shownPositions = this.symbolViews.map(function () {
            return -1;
          });
          this.placeSymbols(this.motion);
        };
        _proto.spin = function spin(newStop, secondsAtFullSpeed) {
          this.previousStop = this.stop;
          this.stop = newStop;
          this.motion.start(secondsAtFullSpeed);
        }

        /** The view that shows this row; 0 is the top row. Only use it while the reel stands still. */;
        _proto.symbolAtRow = function symbolAtRow(row) {
          return this.symbolViews[this.wrap(row, this.symbolViews.length)];
        }

        /** Puts a symbol at its place. Row 0 is the top row; the row can be a fraction or outside the window. */;
        _proto.turn = function turn(motion, seconds) {
          motion.advance(seconds);
          this.placeSymbols(motion);
          if (!motion.isMoving) {
            this.stopped.emit(this.reelIndex);
          }
        }

        // The whole spin is one long column of symbols. It ends at line 0, which is the top row of the result.
        // rowsLeft says which line of the column is at the top of the window now.
        ;

        _proto.placeSymbols = function placeSymbols(motion) {
          var lineAboveWindow = Math.floor(motion.rowsLeft) - 1;
          for (var offset = 0; offset < this.symbolViews.length; offset++) {
            var line = lineAboveWindow + offset;
            var viewIndex = this.wrap(line, this.symbolViews.length);
            this.place(this.symbolViews[viewIndex].node, line - motion.rowsLeft);
            this.showPicture(viewIndex, this.stripPositionOf(line, motion));
          }
        }

        // The column starts with the symbols of the previous stop, so nothing jumps when the reel starts.
        // All lines before that already belong to the new stop.
        ;

        _proto.stripPositionOf = function stripPositionOf(line, motion) {
          var previousTopLine = motion.rowsInSpin;
          if (motion.isMoving && line >= previousTopLine) {
            return this.wrap(this.previousStop + line - previousTopLine, this.strip.length);
          }
          return this.wrap(this.stop + line, this.strip.length);
        };
        _proto.showPicture = function showPicture(viewIndex, stripPosition) {
          if (this.shownPositions[viewIndex] === stripPosition) {
            return;
          }
          this.shownPositions[viewIndex] = stripPosition;
          this.symbolViews[viewIndex].show(this.pictures[this.strip[stripPosition]]);
        }

        /** Like %, but the result is never negative: wrap(-1, 5) is 4. */;
        _proto.wrap = function wrap(value, length) {
          return (value % length + length) % length;
        };
        _createClass(ReelView, [{
          key: "rowCount",
          get: function get() {
            return this.symbolViews.length - SPARE_SYMBOLS;
          }
        }]);
        return ReelView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "symbolViews", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "rowsPerSecond", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 22;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Signal.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "df865bJ6EtPE77kpW2epJsA", "Signal", undefined);
      /** An event that other code can listen to. C# has events built in; TypeScript needs this small class. */
      var Signal = exports('Signal', /*#__PURE__*/function () {
        function Signal() {
          this.listeners = [];
        }
        var _proto = Signal.prototype;
        /** Calls the callback on every emit. The owner is used as `this` and to remove the callback later. */
        _proto.on = function on(callback, owner) {
          this.listeners.push({
            callback: callback,
            owner: owner
          });
        }

        /** Removes every callback of this owner. */;
        _proto.off = function off(owner) {
          this.listeners = this.listeners.filter(function (listener) {
            return listener.owner !== owner;
          });
        };
        _proto.emit = function emit() {
          for (var _len = arguments.length, values = new Array(_len), _key = 0; _key < _len; _key++) {
            values[_key] = arguments[_key];
          }
          for (var _iterator = _createForOfIteratorHelperLoose(this.listeners.slice()), _step; !(_step = _iterator()).done;) {
            var listener = _step.value;
            listener.callback.apply(listener.owner, values);
          }
        };
        return Signal;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlotEvents.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, EventHandler, SlotPart;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EventHandler = module.EventHandler;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "491699jvv5OVJLrPr5nbAll", "SlotEvents", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the machine's events in the Inspector, so you can react to them without changing SlotKit. */
      var SlotEvents = exports('SlotEvents', (_dec = ccclass('SlotEvents'), _dec2 = property([EventHandler]), _dec3 = property({
        type: [EventHandler],
        tooltip: 'Gives the number of the reel; 0 is the left one'
      }), _dec4 = property({
        type: [EventHandler],
        tooltip: 'Only called when the spin won something'
      }), _dec5 = property([EventHandler]), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(SlotEvents, _SlotPart);
        function SlotEvents() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "onSpinStarted", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "onReelStopped", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "onWon", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "onSpinFinished", _descriptor4, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = SlotEvents.prototype;
        _proto.connect = function connect() {
          var _this2 = this;
          this.machine.spinStarted.on(function () {
            return EventHandler.emitEvents(_this2.onSpinStarted);
          }, this);
          this.machine.reelStopped.on(function (reelIndex) {
            return EventHandler.emitEvents(_this2.onReelStopped, reelIndex);
          }, this);
          this.machine.winPaid.on(this.emitWon, this);
          this.machine.winShown.on(function () {
            return EventHandler.emitEvents(_this2.onSpinFinished);
          }, this);
        };
        _proto.disconnect = function disconnect() {
          this.machine.spinStarted.off(this);
          this.machine.reelStopped.off(this);
          this.machine.winPaid.off(this);
          this.machine.winShown.off(this);
        };
        _proto.emitWon = function emitWon(context) {
          if (context.outcome.visibleWin > 0) {
            EventHandler.emitEvents(this.onWon);
          }
        };
        return SlotEvents;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "onSpinStarted", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "onReelStopped", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "onWon", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "onSpinFinished", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlotFeature.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "f40c2ErVFlKF4a3v8xuBlvC", "SlotFeature", undefined);
      /**
       * The base class of every add-on's rules. Override only the moments you need.
       * They are called in this order: onSpinRequested, onSpinAccepted, onOutcomeDecided, onWinPaid.
       */
      var SlotFeature = exports('SlotFeature', /*#__PURE__*/function () {
        function SlotFeature() {}
        var _proto = SlotFeature.prototype;
        /** The player wants to spin. The spin can still be refused, so do not change your own state here. */
        _proto.onSpinRequested = function onSpinRequested(_context) {}

        /** The bet has been taken and the spin will happen. */;
        _proto.onSpinAccepted = function onSpinAccepted(_context) {}

        /** The result is known but the player has not seen it. Add wins or multipliers here. */;
        _proto.onOutcomeDecided = function onOutcomeDecided(_context) {}

        /** The reels have stopped and the win has been paid. Ask for another spin here if you need one. */;
        _proto.onWinPaid = function onWinPaid(_context) {};
        _createClass(SlotFeature, [{
          key: "order",
          get: /** Features with a lower number go first. */
          function get() {
            return 0;
          }
        }]);
        return SlotFeature;
      }());

      /** The features of a machine, always sorted by their order. */
      var FeatureList = exports('FeatureList', /*#__PURE__*/function () {
        function FeatureList() {
          this.features = [];
        }
        var _proto2 = FeatureList.prototype;
        _proto2.add = function add(feature) {
          var insertAt = 0;
          while (insertAt < this.features.length && this.features[insertAt].order <= feature.order) {
            insertAt++;
          }
          this.features.splice(insertAt, 0, feature);
        };
        _proto2.spinRequested = function spinRequested(context) {
          this.features.forEach(function (feature) {
            return feature.onSpinRequested(context);
          });
        };
        _proto2.spinAccepted = function spinAccepted(context) {
          this.features.forEach(function (feature) {
            return feature.onSpinAccepted(context);
          });
        };
        _proto2.outcomeDecided = function outcomeDecided(context) {
          this.features.forEach(function (feature) {
            return feature.onOutcomeDecided(context);
          });
        };
        _proto2.winPaid = function winPaid(context) {
          this.features.forEach(function (feature) {
            return feature.onWinPaid(context);
          });
        };
        return FeatureList;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlotMachine.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SpinFlow.ts', './MachineReader.ts', './GameSession.ts', './Signal.ts', './Random.ts', './SpinEngine.ts', './ReelView.ts', './SymbolArt.ts', './WinStep.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _createClass, _asyncToGenerator, _regeneratorRuntime, cclegacy, _decorator, JsonAsset, error, isValid, Component, SpinFlow, SpinState, readMachine, GameSession, Signal, SeededRandom, SpinEngine, ReelView, SPARE_SYMBOLS, SymbolArt, wait;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      JsonAsset = module.JsonAsset;
      error = module.error;
      isValid = module.isValid;
      Component = module.Component;
    }, function (module) {
      SpinFlow = module.SpinFlow;
      SpinState = module.SpinState;
    }, function (module) {
      readMachine = module.readMachine;
    }, function (module) {
      GameSession = module.GameSession;
    }, function (module) {
      Signal = module.Signal;
    }, function (module) {
      SeededRandom = module.SeededRandom;
    }, function (module) {
      SpinEngine = module.SpinEngine;
    }, function (module) {
      ReelView = module.ReelView;
      SPARE_SYMBOLS = module.SPARE_SYMBOLS;
    }, function (module) {
      SymbolArt = module.SymbolArt;
    }, function (module) {
      wait = module.wait;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "8334fSCU/NFZZra3woTqtax", "SlotMachine", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * The heart of the game. It reads the machine file, starts the reels and tells the other parts what happens.
       * It does not draw anything and does not know which parts exist, so parts can be added or removed freely.
       *
       * The order of events in one spin:
       * spinStarted, reelStopped (once for each reel), winPaid, the win steps, winShown.
       */
      var SlotMachine = exports('SlotMachine', (_dec = ccclass('SlotMachine'), _dec2 = property({
        type: JsonAsset,
        tooltip: 'The JSON file with the reels, symbols, pays and bets'
      }), _dec3 = property({
        type: SymbolArt,
        tooltip: 'The pictures of the symbols'
      }), _dec4 = property({
        type: [ReelView],
        tooltip: 'The reels from left to right'
      }), _dec5 = property({
        min: 0,
        tooltip: 'How long the first reel turns at full speed, in seconds'
      }), _dec6 = property({
        min: 0,
        tooltip: 'How much longer each next reel turns, in seconds'
      }), _dec7 = property({
        min: 0,
        tooltip: 'The pause before a spin that starts by itself, such as a free spin, in seconds'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SlotMachine, _Component);
        function SlotMachine() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "machineFile", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "symbolArt", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "reels", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "firstReelTime", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "extraTimePerReel", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pauseBeforeNextSpin", _descriptor6, _assertThisInitialized(_this));
          /** The bet is taken, the result is decided and the reels start. */
          _this.spinStarted = new Signal();
          /** The spin could not start. The text says why, for example "Not enough credits". */
          _this.spinRefused = new Signal();
          /** One reel has stopped. The number is the reel; 0 is the left one. */
          _this.reelStopped = new Signal();
          /** All reels have stopped and the win is in the wallet. */
          _this.winPaid = new Signal();
          /** The player has seen everything this spin won. */
          _this.winShown = new Signal();
          /** isBusy has changed. */
          _this.busyChanged = new Signal();
          /** These three exist as soon as isReady is true. */
          _this.definition = void 0;
          _this.session = void 0;
          /** The random numbers of this machine. Add-ons use it too, so tests can repeat a whole game. */
          _this.random = void 0;
          _this.ready = false;
          _this.engine = void 0;
          _this.flow = void 0;
          _this.winSteps = [];
          _this.movingReels = 0;
          _this.startsNextSpinItself = false;
          return _this;
        }
        var _proto = SlotMachine.prototype;
        _proto.onLoad = function onLoad() {
          var problems = this.findProblems();
          if (problems.length > 0) {
            error("SlotKit: \"" + this.node.name + "\" cannot start.\n- " + problems.join('\n- '));
            return;
          }
          this.startNewGame();
        };
        _proto.onDestroy = function onDestroy() {
          // Cocos destroys child nodes first, so the reels are usually gone already
          for (var _iterator = _createForOfIteratorHelperLoose(this.reels.filter(function (existing) {
              return isValid(existing);
            })), _step; !(_step = _iterator()).done;) {
            var reel = _step.value;
            reel.stopped.off(this);
          }
        }

        /** Starts a spin. Nothing happens while another spin is running. */;
        _proto.requestSpin = function requestSpin() {
          if (!this.isBusy) {
            this.startSpin();
          }
        }

        /** Adds rules, for example free spins. Add-ons call this when the game starts. */;
        _proto.addFeature = function addFeature(feature) {
          this.flow.features.add(feature);
        };
        _proto.addWinStep = function addWinStep(step) {
          this.winSteps.push(step);
          this.winSteps.sort(function (left, right) {
            return left.order - right.order;
          });
        };
        _proto.removeWinStep = function removeWinStep(step) {
          this.winSteps = this.winSteps.filter(function (existing) {
            return existing !== step;
          });
        }

        /** The object that shows the symbol at this place in the window. */;
        _proto.symbolAt = function symbolAt(position) {
          return this.reels[position.reel].symbolAtRow(position.row);
        }

        /** For testing: the next spin stops here instead of at random. */;
        _proto.forceNextStops = function forceNextStops(stops) {
          this.engine.forceNextStops(stops);
        }

        /** Everything that stops this machine from working. An empty list means it is fine. */;
        _proto.findProblems = function findProblems() {
          if (!this.machineFile) {
            return ['No machine file is chosen.'];
          }
          var _readMachine = readMachine(this.machineFile.json),
            machine = _readMachine.machine,
            problems = _readMachine.problems;
          if (!machine) {
            return problems;
          }
          return this.findReelProblems(machine).concat(this.findArtProblems(machine));
        };
        _proto.findReelProblems = function findReelProblems(machine) {
          var problems = [];
          if (this.reels.length !== machine.reels) {
            problems.push("The machine file has " + machine.reels + " reels, but the Reels list has " + this.reels.length + ".");
          }
          var neededViews = machine.rows + SPARE_SYMBOLS;
          this.reels.forEach(function (reel, reelIndex) {
            if (!reel) {
              problems.push("Place " + (reelIndex + 1) + " in the Reels list is empty.");
            } else if (reel.symbolViews.length < neededViews) {
              problems.push("Reel " + (reelIndex + 1) + " needs " + neededViews + " symbol views: one for each row and " + SPARE_SYMBOLS + " spare ones.");
            }
          });
          return problems;
        };
        _proto.findArtProblems = function findArtProblems(machine) {
          var art = this.symbolArt;
          if (!art) {
            return ['No Symbol Art is chosen.'];
          }
          return machine.symbols.filter(function (symbol) {
            return !art.findPicture(symbol.id);
          }).map(function (symbol) {
            return art.node.name + " has no picture for the symbol \"" + symbol.id + "\".";
          });
        };
        _proto.startNewGame = function startNewGame() {
          this.definition = readMachine(this.machineFile.json).machine;
          this.random = new SeededRandom();
          this.session = new GameSession(this.definition);
          this.engine = new SpinEngine(this.definition, this.random);
          this.flow = new SpinFlow(this.session, this.engine);
          this.loadReels();
          this.ready = true;
        };
        _proto.loadReels = function loadReels() {
          var _this2 = this;
          var pictures = this.definition.symbols.map(function (symbol) {
            return _this2.symbolArt.findPicture(symbol.id);
          });
          this.reels.forEach(function (reel, reelIndex) {
            var strip = _this2.definition.reelStrips[reelIndex];
            reel.load(reelIndex, strip, pictures, _this2.random.next(strip.length));
            reel.stopped.on(_this2.onReelStopped, _this2);
          });
        };
        _proto.startSpin = function startSpin() {
          var _this3 = this;
          this.startsNextSpinItself = false;
          var context = this.flow.requestSpin();
          if (!context) {
            return;
          }
          if (context.rejectionReason) {
            this.busyChanged.emit();
            this.spinRefused.emit(context.rejectionReason);
            return;
          }
          this.movingReels = this.reels.length;
          this.reels.forEach(function (reel, reelIndex) {
            reel.spin(context.outcome.stops[reelIndex], _this3.firstReelTime + _this3.extraTimePerReel * reelIndex);
          });
          this.busyChanged.emit();
          this.spinStarted.emit(context);
        };
        _proto.onReelStopped = function onReelStopped(reelIndex) {
          this.reelStopped.emit(reelIndex);
          this.movingReels--;
          if (this.movingReels > 0) {
            return;
          }
          var context = this.flow.current;
          this.flow.payWin();
          this.winPaid.emit(context);
          void this.showWin(context);
        };
        _proto.showWin = /*#__PURE__*/function () {
          var _showWin = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(context) {
            var _iterator2, _step2, step;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  _iterator2 = _createForOfIteratorHelperLoose(this.winSteps.slice());
                case 1:
                  if ((_step2 = _iterator2()).done) {
                    _context.next = 7;
                    break;
                  }
                  step = _step2.value;
                  _context.next = 5;
                  return step.show(context);
                case 5:
                  _context.next = 1;
                  break;
                case 7:
                  this.flow.finish();
                  this.startsNextSpinItself = context.spinAgain;
                  this.winShown.emit(context);
                  this.busyChanged.emit();
                  if (!this.startsNextSpinItself) {
                    _context.next = 15;
                    break;
                  }
                  _context.next = 14;
                  return wait(this, this.pauseBeforeNextSpin);
                case 14:
                  this.startSpin();
                case 15:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function showWin(_x) {
            return _showWin.apply(this, arguments);
          }
          return showWin;
        }();
        _createClass(SlotMachine, [{
          key: "isReady",
          get: /** False when the setup has a mistake. The Console then says what to fix. */
          function get() {
            return this.ready;
          }

          /** True from the start of a spin until the player may press the button again. */
        }, {
          key: "isBusy",
          get: function get() {
            return !this.ready || this.flow.state !== SpinState.Idle || this.startsNextSpinItself;
          }
        }]);
        return SlotMachine;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "machineFile", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "symbolArt", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "reels", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "firstReelTime", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.6;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "extraTimePerReel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.25;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "pauseBeforeNextSpin", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.6;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlotPart.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotMachine.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, isValid, error, Component, SlotMachine;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      isValid = module.isValid;
      error = module.error;
      Component = module.Component;
    }, function (module) {
      SlotMachine = module.SlotMachine;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "c355foVXD9PJrUiZvqCRBPf", "SlotPart", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * The base class of every part. It finds the machine and connects to it when the game starts.
       * To make your own part: write a class that extends SlotPart, listen to the machine's events in connect,
       * and stop listening in disconnect.
       */
      var SlotPart = exports('SlotPart', (_dec = ccclass('SlotPart'), _dec2 = property({
        type: SlotMachine,
        tooltip: 'Leave this empty to use the Slot Machine above this node in the Hierarchy'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SlotPart, _Component);
        function SlotPart() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "machine", _descriptor, _assertThisInitialized(_this));
          _this.isConnected = false;
          return _this;
        }
        var _proto = SlotPart.prototype;
        _proto.start = function start() {
          this.connectToMachine();
        };
        _proto.onDestroy = function onDestroy() {
          if (this.isConnected && isValid(this.machine)) {
            this.disconnect();
          }
        }

        /** Called once, when the machine is ready. Listen to its events and show the first values here. */;
        _proto.connectToMachine = function connectToMachine() {
          var _this$machine;
          this.machine = (_this$machine = this.machine) != null ? _this$machine : this.findMachineAbove();
          if (!this.machine) {
            error("SlotKit: \"" + this.node.name + "\" has no Slot Machine. Put it under one, or fill in its Machine field.");
            return;
          }

          // The machine has already explained in the Console what is wrong
          if (!this.machine.isReady) {
            return;
          }
          this.isConnected = true;
          this.connect();
        };
        _proto.findMachineAbove = function findMachineAbove() {
          var _node;
          var node = this.node;
          while (node && !node.getComponent(SlotMachine)) {
            node = node.parent;
          }
          return (_node = node) == null ? void 0 : _node.getComponent(SlotMachine);
        };
        return SlotPart;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "machine", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SlotSounds.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './MachineDefinition.ts', './SlotPart.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, AudioSource, AudioClip, WinLevel, SlotPart;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      AudioSource = module.AudioSource;
      AudioClip = module.AudioClip;
    }, function (module) {
      WinLevel = module.WinLevel;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "690bbeC6SFDkJFVVAtx3UBb", "SlotSounds", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Plays a sound at each moment of a spin. Leave a sound empty to skip it. */
      var SlotSounds = exports('SlotSounds', (_dec = ccclass('SlotSounds'), _dec2 = property(AudioSource), _dec3 = property(AudioClip), _dec4 = property(AudioClip), _dec5 = property(AudioClip), _dec6 = property({
        type: AudioClip,
        tooltip: 'For big, mega and epic wins'
      }), _dec7 = property({
        type: AudioClip,
        tooltip: 'When there are not enough credits'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(SlotSounds, _SlotPart);
        function SlotSounds() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "audioSource", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spin", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "reelStop", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "win", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bigWin", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "refused", _descriptor6, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = SlotSounds.prototype;
        _proto.connect = function connect() {
          var _this2 = this;
          this.machine.spinStarted.on(function () {
            return _this2.play(_this2.spin);
          }, this);
          this.machine.spinRefused.on(function () {
            return _this2.play(_this2.refused);
          }, this);
          this.machine.reelStopped.on(function () {
            return _this2.play(_this2.reelStop);
          }, this);
          this.machine.winPaid.on(this.playWin, this);
        };
        _proto.disconnect = function disconnect() {
          this.machine.spinStarted.off(this);
          this.machine.spinRefused.off(this);
          this.machine.reelStopped.off(this);
          this.machine.winPaid.off(this);
        };
        _proto.playWin = function playWin(context) {
          var _context$outcome = context.outcome,
            visibleWin = _context$outcome.visibleWin,
            totalBet = _context$outcome.totalBet;
          var level = this.machine.definition.winLevelOf(visibleWin, totalBet);
          if (level >= WinLevel.Big) {
            this.play(this.bigWin);
          } else if (level === WinLevel.Normal) {
            this.play(this.win);
          }
        };
        _proto.play = function play(clip) {
          if (clip) {
            this.audioSource.playOneShot(clip);
          }
        };
        return SlotSounds;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "audioSource", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "spin", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "reelStop", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "win", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "bigWin", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "refused", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SpinButton.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, SlotPart;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
    }, function (module) {
      SlotPart = module.SlotPart;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "f5277iezpRLwrPHk1bdl3/2", "SpinButton", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Asks the machine to spin. The button is off while the machine is busy. */
      var SpinButton = exports('SpinButton', (_dec = ccclass('SpinButton'), _dec2 = property(Button), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(SpinButton, _SlotPart);
        function SpinButton() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "button", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = SpinButton.prototype;
        _proto.connect = function connect() {
          this.button.node.on(Button.EventType.CLICK, this.machine.requestSpin, this.machine);
          this.machine.busyChanged.on(this.refresh, this);
          this.refresh();
        };
        _proto.disconnect = function disconnect() {
          var _this$button$node;
          (_this$button$node = this.button.node) == null || _this$button$node.off(Button.EventType.CLICK, this.machine.requestSpin, this.machine);
          this.machine.busyChanged.off(this);
        };
        _proto.refresh = function refresh() {
          this.button.interactable = !this.machine.isBusy;
        };
        return SpinButton;
      }(SlotPart), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "button", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SpinContext.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "469bdPBjKJM0qgSh75NrJ1W", "SpinContext", undefined);
      /** One spin on its way through the game. Features read it and may change it. */
      var SpinContext = exports('SpinContext', /*#__PURE__*/function () {
        function SpinContext(machine, lineBet) {
          /** A free spin takes no credits. */
          this.isFreeSpin = false;
          /** Why the spin may not start, in words for the player. Null when it may. */
          this.rejectionReason = null;
          /** Set to true to start the next spin without the player pressing the button. */
          this.spinAgain = false;
          this.decidedOutcome = null;
          this.machine = machine;
          this.lineBet = lineBet;
        }
        _createClass(SpinContext, [{
          key: "totalBet",
          get: function get() {
            return this.lineBet * this.machine.paylines.length;
          }

          /** The result. It does not exist until the spin has been accepted. */
        }, {
          key: "outcome",
          get: function get() {
            if (!this.decidedOutcome) {
              throw new Error('This spin has no outcome yet, because it has not been accepted.');
            }
            return this.decidedOutcome;
          },
          set: function set(outcome) {
            this.decidedOutcome = outcome;
          }
        }]);
        return SpinContext;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SpinEngine.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SpinOutcome.ts', './SymbolGrid.ts', './WinRules.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, SpinOutcome, SymbolGrid, PaylineRule, ScatterRule;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SpinOutcome = module.SpinOutcome;
    }, function (module) {
      SymbolGrid = module.SymbolGrid;
    }, function (module) {
      PaylineRule = module.PaylineRule;
      ScatterRule = module.ScatterRule;
    }],
    execute: function () {
      cclegacy._RF.push({}, "6ca3ag+nUJAc5wOkQey5sWY", "SpinEngine", undefined);

      /** Decides where the reels stop and what that wins. It knows nothing about credits or graphics. */
      var SpinEngine = exports('SpinEngine', /*#__PURE__*/function () {
        /** Uses paylines and scatters, unless you give your own list of win rules. */
        function SpinEngine(machine, random, winRules) {
          if (winRules === void 0) {
            winRules = [new PaylineRule(), new ScatterRule()];
          }
          this.forcedStops = null;
          this.machine = machine;
          this.random = random;
          this.winRules = winRules;
        }
        var _proto = SpinEngine.prototype;
        _proto.spin = function spin(lineBet) {
          var _this$forcedStops;
          var stops = (_this$forcedStops = this.forcedStops) != null ? _this$forcedStops : this.chooseRandomStops();
          this.forcedStops = null;
          return this.outcomeAt(stops, lineBet);
        }

        /** What these stops would win. Nothing here is random. */;
        _proto.outcomeAt = function outcomeAt(stops, lineBet) {
          var grid = new SymbolGrid(this.machine, stops);
          var outcome = new SpinOutcome(stops, grid, lineBet, lineBet * this.machine.paylines.length);
          for (var _iterator = _createForOfIteratorHelperLoose(this.winRules), _step; !(_step = _iterator()).done;) {
            var winRule = _step.value;
            winRule.findWins(this.machine, outcome);
          }
          return outcome;
        }

        /** For testing: the next spin stops here instead of at random. */;
        _proto.forceNextStops = function forceNextStops(stops) {
          if (stops.length !== this.machine.reels) {
            throw new Error("Expected " + this.machine.reels + " stops, one for each reel, but got " + stops.length + ".");
          }
          this.forcedStops = stops;
        };
        _proto.chooseRandomStops = function chooseRandomStops() {
          var _this = this;
          return this.machine.reelStrips.map(function (strip) {
            return _this.random.next(strip.length);
          });
        };
        return SpinEngine;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SpinFlow.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotFeature.ts', './SpinContext.ts'], function (exports) {
  var _createClass, cclegacy, FeatureList, SpinContext;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      FeatureList = module.FeatureList;
    }, function (module) {
      SpinContext = module.SpinContext;
    }],
    execute: function () {
      cclegacy._RF.push({}, "68e9cYDfCFCP4aJiuIfnarb", "SpinFlow", undefined);
      var NOT_ENOUGH_CREDITS = 'Not enough credits';
      var SpinState = exports('SpinState', /*#__PURE__*/function (SpinState) {
        SpinState["Idle"] = "Idle";
        SpinState["Spinning"] = "Spinning";
        SpinState["ShowingWin"] = "ShowingWin";
        return SpinState;
      }({}));

      /**
       * Takes one spin from the bet to the payout: Idle, Spinning, ShowingWin and back to Idle.
       * The screen calls the three methods; this class makes sure they only work in the right order.
       */
      var SpinFlow = exports('SpinFlow', /*#__PURE__*/function () {
        function SpinFlow(session, engine) {
          this.features = new FeatureList();
          this.currentState = SpinState.Idle;
          this.currentSpin = null;
          this.session = session;
          this.engine = engine;
        }
        var _proto = SpinFlow.prototype;
        /**
         * Step 1: takes the bet and decides the result. Returns null when the flow is busy.
         * When the spin is refused, the returned context has a rejectionReason and nothing has changed.
         */
        _proto.requestSpin = function requestSpin() {
          if (this.currentState !== SpinState.Idle) {
            return null;
          }
          var context = new SpinContext(this.session.machine, this.session.bet.lineBet);
          this.features.spinRequested(context);
          if (!context.rejectionReason && !context.isFreeSpin && !this.session.wallet.tryTake(context.totalBet)) {
            context.rejectionReason = NOT_ENOUGH_CREDITS;
          }
          if (context.rejectionReason) {
            return context;
          }
          this.features.spinAccepted(context);
          context.outcome = this.engine.spin(context.lineBet);
          this.features.outcomeDecided(context);
          this.currentSpin = context;
          this.currentState = SpinState.Spinning;
          return context;
        }

        /** Step 2: call this when all reels have stopped. It pays the win. */;
        _proto.payWin = function payWin() {
          var context = this.checkState(SpinState.Spinning);
          this.session.wallet.add(context.outcome.totalWin);
          this.features.winPaid(context);
          this.currentState = SpinState.ShowingWin;
        }

        /** Step 3: call this when the win has been shown. The next spin may start. */;
        _proto.finish = function finish() {
          this.checkState(SpinState.ShowingWin);
          this.currentSpin = null;
          this.currentState = SpinState.Idle;
        };
        _proto.checkState = function checkState(expected) {
          if (this.currentState !== expected || !this.currentSpin) {
            throw new Error("The spin is " + this.currentState + ", but this step needs it to be " + expected + ".");
          }
          return this.currentSpin;
        };
        _createClass(SpinFlow, [{
          key: "state",
          get: function get() {
            return this.currentState;
          }

          /** The spin that is running, or null. */
        }, {
          key: "current",
          get: function get() {
            return this.currentSpin;
          }
        }]);
        return SpinFlow;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SpinOutcome.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "903daoBy+xDKqxDnu6PFkQQ", "SpinOutcome", undefined);
      /** A win on one payline. */
      /** A win from scatters anywhere in the window. */
      /** A win added by an add-on, such as a jackpot. */
      /** Everything that happened in one spin. It is complete before the reels start to turn. */
      var SpinOutcome = exports('SpinOutcome', /*#__PURE__*/function () {
        function SpinOutcome( /** The strip position that each reel shows in its top row. */
        stops, grid, lineBet, totalBet) {
          this.lineWins = [];
          this.scatterWin = null;
          /** Wins from add-ons. The multiplier does not change them. */
          this.extraWins = [];
          /** Multiplies line and scatter wins, for example during free spins. */
          this.multiplier = 1;
          this.stops = stops;
          this.grid = grid;
          this.lineBet = lineBet;
          this.totalBet = totalBet;
        }

        /** Everything this spin pays. */
        var _proto = SpinOutcome.prototype;
        _proto.sumWins = function sumWins(includeSurprises) {
          var reelWins = this.scatterWin ? this.scatterWin.amount : 0;
          for (var _iterator = _createForOfIteratorHelperLoose(this.lineWins), _step; !(_step = _iterator()).done;) {
            var lineWin = _step.value;
            reelWins += lineWin.amount;
          }
          var total = reelWins * this.multiplier;
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.extraWins), _step2; !(_step2 = _iterator2()).done;) {
            var extraWin = _step2.value;
            if (includeSurprises || !extraWin.isSurprise) {
              total += extraWin.amount;
            }
          }
          return total;
        };
        _createClass(SpinOutcome, [{
          key: "totalWin",
          get: function get() {
            return this.sumWins(true);
          }

          /** What the player may know as soon as the reels stop: totalWin without surprises. */
        }, {
          key: "visibleWin",
          get: function get() {
            return this.sumWins(false);
          }
        }]);
        return SpinOutcome;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/StandardFeatures.ts", ['cc', './FreeSpinsFeature.ts', './JackpotFeature.ts', './PickBonusFeature.ts'], function (exports) {
  var cclegacy, FreeSpinsFeature, JackpotFeature, PickBonusFeature;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      FreeSpinsFeature = module.FreeSpinsFeature;
    }, function (module) {
      JackpotFeature = module.JackpotFeature;
    }, function (module) {
      PickBonusFeature = module.PickBonusFeature;
    }],
    execute: function () {
      exports('addStandardFeatures', addStandardFeatures);
      cclegacy._RF.push({}, "102d57146BO776+KCxoPUIs", "StandardFeatures", undefined);

      /** Adds every feature that the machine file has settings for. */
      function addStandardFeatures(features, machine, random) {
        if (machine.freeSpins) {
          features.add(new FreeSpinsFeature(machine));
        }
        if (machine.pickBonus) {
          features.add(new PickBonusFeature(machine, random));
        }
        if (machine.jackpot) {
          features.add(new JackpotFeature(machine));
        }
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SymbolArt.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, SpriteFrame, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      SpriteFrame = module.SpriteFrame;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "4e405Cd1CxB2LrBRrEcc4v3", "SymbolArt", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * The pictures of all symbols. A picture belongs to the symbol with the same name:
       * "seven.png" is the picture of the symbol "seven" in the machine file.
       */
      var SymbolArt = exports('SymbolArt', (_dec = ccclass('SymbolArt'), _dec2 = property({
        type: [SpriteFrame],
        tooltip: 'Drag in one picture for each symbol. The order does not matter'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SymbolArt, _Component);
        function SymbolArt() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "pictures", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = SymbolArt.prototype;
        /** The picture of this symbol, or null. */
        _proto.findPicture = function findPicture(symbolId) {
          var _this$pictures$find;
          return (_this$pictures$find = this.pictures.find(function (picture) {
            return picture !== null && picture.name === symbolId;
          })) != null ? _this$pictures$find : null;
        };
        return SymbolArt;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "pictures", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SymbolDefinition.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "68838bcRX5JNJY7jBJbTNoo", "SymbolDefinition", undefined);
      /** What a symbol does when it lands. */
      var SymbolKind = exports('SymbolKind', /*#__PURE__*/function (SymbolKind) {
        SymbolKind[SymbolKind["Regular"] = 0] = "Regular";
        SymbolKind[SymbolKind["Wild"] = 1] = "Wild";
        SymbolKind[SymbolKind["Scatter"] = 2] = "Scatter";
        SymbolKind[SymbolKind["Special"] = 3] = "Special";
        return SymbolKind;
      }({}));

      /** One symbol of a machine and what it pays. */
      var SymbolDefinition = exports('SymbolDefinition', /*#__PURE__*/function () {
        function SymbolDefinition( /** The symbol's name in the machine file. The picture is found by the same name. */
        id, kind, multiplierByMatches) {
          this.id = id;
          this.kind = kind;
          this.multiplierByMatches = multiplierByMatches;
        }

        /**
         * How many times the bet this many matching symbols pay, or 0.
         * Scatters multiply the total bet; all other symbols multiply the line bet.
         */
        var _proto = SymbolDefinition.prototype;
        _proto.multiplierFor = function multiplierFor(matches) {
          var _this$multiplierByMat;
          return (_this$multiplierByMat = this.multiplierByMatches.get(matches)) != null ? _this$multiplierByMat : 0;
        };
        return SymbolDefinition;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SymbolGrid.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2d7bfGO3L5DEZEu3WSpG5o7", "SymbolGrid", undefined);
      /** One cell of the window: reel 0 is the left reel and row 0 is the top row. */
      /** The symbols that show in the window after a spin. */
      var SymbolGrid = exports('SymbolGrid', /*#__PURE__*/function () {
        /** Reads the window from the reel strips. A strip is a loop, so its end joins its start. */
        function SymbolGrid(machine, stops) {
          /** symbols[reel][row] */
          this.symbols = void 0;
          this.symbols = machine.reelStrips.map(function (strip, reel) {
            var shown = [];
            for (var row = 0; row < machine.rows; row++) {
              shown.push(strip[(stops[reel] + row) % strip.length]);
            }
            return shown;
          });
        }

        /** The symbol index at this cell. */
        var _proto = SymbolGrid.prototype;
        _proto.symbolAt = function symbolAt(reel, row) {
          return this.symbols[reel][row];
        }

        /** Every cell that shows this symbol. */;
        _proto.positionsOf = function positionsOf(symbol) {
          var positions = [];
          this.symbols.forEach(function (shown, reel) {
            shown.forEach(function (shownSymbol, row) {
              if (shownSymbol === symbol) {
                positions.push({
                  reel: reel,
                  row: row
                });
              }
            });
          });
          return positions;
        };
        return SymbolGrid;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SymbolLookup.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "5eacccxEFBMoZEM/tpZaC0c", "SymbolLookup", undefined);
      /** Finds the number of a symbol by its id while a machine file is read, and reports unknown ids. */
      var SymbolLookup = exports('SymbolLookup', /*#__PURE__*/function () {
        function SymbolLookup(problems) {
          this.indexById = new Map();
          this.problems = problems;
        }
        var _proto = SymbolLookup.prototype;
        _proto.add = function add(id, symbolIndex) {
          if (!id) {
            this.problems.push("Symbol " + (symbolIndex + 1) + " has no id.");
          } else if (this.indexById.has(id)) {
            this.problems.push("Two symbols have the id \"" + id + "\".");
          } else {
            this.indexById.set(id, symbolIndex);
          }
        }

        /** Returns the symbol's index. An unknown id is reported together with the place that uses it. */;
        _proto.find = function find(id, usedBy) {
          var symbolIndex = this.indexById.get(id);
          if (symbolIndex === undefined) {
            this.problems.push(usedBy + " uses the symbol \"" + id + "\", which is not in the symbols list.");
            return 0;
          }
          return symbolIndex;
        };
        return SymbolLookup;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SymbolView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "d0f32o4UbBN14AdMDkkPT6y", "SymbolView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PULSES_PER_SECOND = 1.6;
      var PULSE_SIZE = 0.12;

      /** Shows one symbol. The reel reuses a few of these for its whole strip. */
      var SymbolView = exports('SymbolView', (_dec = ccclass('SymbolView'), _dec2 = property(Sprite), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SymbolView, _Component);
        function SymbolView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "sprite", _descriptor, _assertThisInitialized(_this));
          _this.isHighlighted = false;
          _this.highlightTime = 0;
          return _this;
        }
        var _proto = SymbolView.prototype;
        _proto.update = function update(seconds) {
          if (this.isHighlighted) {
            this.pulse(seconds);
          }
        }

        /** Changes the picture. */;
        _proto.show = function show(picture) {
          this.sprite.spriteFrame = picture;
        }

        /** A highlighted symbol grows and shrinks to show that it won. */;
        _proto.setHighlighted = function setHighlighted(highlighted) {
          this.isHighlighted = highlighted;
          this.highlightTime = 0;
          this.node.setScale(1, 1, 1);
        };
        _proto.pulse = function pulse(seconds) {
          this.highlightTime += seconds;
          var growth = 0.5 - 0.5 * Math.cos(this.highlightTime * PULSES_PER_SECOND * 2 * Math.PI);
          var scale = 1 + PULSE_SIZE * growth;
          this.node.setScale(scale, scale, 1);
        };
        return SymbolView;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "sprite", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Wallet.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Signal.ts'], function (exports) {
  var _createClass, cclegacy, Signal;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      Signal = module.Signal;
    }],
    execute: function () {
      cclegacy._RF.push({}, "956a5Ldi6FLkZXjfYlF3JL+", "Wallet", undefined);

      /** The player's credits. */
      var Wallet = exports('Wallet', /*#__PURE__*/function () {
        function Wallet(_balance) {
          this.changed = new Signal();
          this.credits = void 0;
          this.credits = Math.max(0, _balance);
        }
        var _proto = Wallet.prototype;
        /** Takes the credits and returns true, or changes nothing and returns false when there are too few. */
        _proto.tryTake = function tryTake(amount) {
          if (amount < 0 || amount > this.credits) {
            return false;
          }
          this.credits -= amount;
          this.changed.emit(this.credits);
          return true;
        };
        _proto.add = function add(amount) {
          if (amount <= 0) {
            return;
          }
          this.credits += amount;
          this.changed.emit(this.credits);
        };
        _createClass(Wallet, [{
          key: "balance",
          get: function get() {
            return this.credits;
          }
        }]);
        return Wallet;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WinLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts', './creditText.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, SlotPart, formatCredits;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      formatCredits = module.formatCredits;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "e4a2cBWwVJJjbNbpsOzbCcB", "WinLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows what the last spin won. */
      var WinLabel = exports('WinLabel', (_dec = ccclass('WinLabel'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(WinLabel, _SlotPart);
        function WinLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "winText", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = WinLabel.prototype;
        _proto.connect = function connect() {
          var _this2 = this;
          this.machine.spinStarted.on(function () {
            return _this2.showWin(0);
          }, this);
          // A bonus game may still follow, so only show what the player can see on the reels
          this.machine.winPaid.on(function (context) {
            return _this2.showWin(context.outcome.visibleWin);
          }, this);
          this.machine.winShown.on(function (context) {
            return _this2.showWin(context.outcome.totalWin);
          }, this);
          this.showWin(0);
        };
        _proto.disconnect = function disconnect() {
          this.machine.spinStarted.off(this);
          this.machine.winPaid.off(this);
          this.machine.winShown.off(this);
        };
        _proto.showWin = function showWin(win) {
          this.winText.string = formatCredits(win);
        };
        return WinLabel;
      }(SlotPart), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "winText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WinPresenter.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './SlotPart.ts', './WinStep.ts', './PaylineView.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _asyncToGenerator, _regeneratorRuntime, _createForOfIteratorHelperLoose, cclegacy, _decorator, CCInteger, isValid, SlotPart, wait, PaylineView;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      CCInteger = module.CCInteger;
      isValid = module.isValid;
    }, function (module) {
      SlotPart = module.SlotPart;
    }, function (module) {
      wait = module.wait;
    }, function (module) {
      PaylineView = module.PaylineView;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "8c4f3FBUj9Ho6SYnN8rySzc", "WinPresenter", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** Shows the wins one after another: the winning symbols pulse and a line connects them. */
      var WinPresenter = exports('WinPresenter', (_dec = ccclass('WinPresenter'), _dec2 = property({
        type: PaylineView,
        tooltip: 'Optional: draws a line through the winning symbols'
      }), _dec3 = property({
        min: 0
      }), _dec4 = property({
        type: CCInteger,
        min: 1,
        tooltip: 'With many wins, only the best ones are shown. All of them are paid'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_SlotPart) {
        _inheritsLoose(WinPresenter, _SlotPart);
        function WinPresenter() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _SlotPart.call.apply(_SlotPart, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "paylineView", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "secondsPerWin", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maximumLines", _descriptor3, _assertThisInitialized(_this));
          _this.order = 0;
          return _this;
        }
        var _proto = WinPresenter.prototype;
        _proto.show = /*#__PURE__*/function () {
          var _show = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(context) {
            var outcome, _iterator, _step, extraWin, bestLines, _iterator2, _step2, lineWin;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  outcome = context.outcome;
                  _iterator = _createForOfIteratorHelperLoose(outcome.extraWins);
                case 2:
                  if ((_step = _iterator()).done) {
                    _context.next = 8;
                    break;
                  }
                  extraWin = _step.value;
                  _context.next = 6;
                  return this.showSymbols(extraWin.positions, false);
                case 6:
                  _context.next = 2;
                  break;
                case 8:
                  if (!outcome.scatterWin) {
                    _context.next = 11;
                    break;
                  }
                  _context.next = 11;
                  return this.showSymbols(outcome.scatterWin.positions, false);
                case 11:
                  bestLines = outcome.lineWins.slice().sort(function (left, right) {
                    return right.amount - left.amount;
                  });
                  bestLines.splice(this.maximumLines);
                  _iterator2 = _createForOfIteratorHelperLoose(bestLines);
                case 14:
                  if ((_step2 = _iterator2()).done) {
                    _context.next = 20;
                    break;
                  }
                  lineWin = _step2.value;
                  _context.next = 18;
                  return this.showSymbols(lineWin.positions, true);
                case 18:
                  _context.next = 14;
                  break;
                case 20:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function show(_x) {
            return _show.apply(this, arguments);
          }
          return show;
        }();
        _proto.connect = function connect() {
          this.machine.addWinStep(this);
        };
        _proto.disconnect = function disconnect() {
          this.machine.removeWinStep(this);
        };
        _proto.showSymbols = /*#__PURE__*/function () {
          var _showSymbols = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(positions, withLine) {
            var _this2 = this;
            var symbols, line;
            return _regeneratorRuntime().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  if (this.isValid) {
                    _context2.next = 2;
                    break;
                  }
                  return _context2.abrupt("return");
                case 2:
                  symbols = positions.map(function (position) {
                    return _this2.machine.symbolAt(position);
                  });
                  line = this.paylineView;
                  symbols.forEach(function (symbol) {
                    return symbol.setHighlighted(true);
                  });
                  if (withLine && isValid(line)) {
                    line.showLine(positions);
                  }
                  _context2.next = 8;
                  return wait(this.machine, this.secondsPerWin);
                case 8:
                  symbols.forEach(function (symbol) {
                    return symbol.setHighlighted(false);
                  });
                  if (isValid(line)) {
                    line.hide();
                  }
                case 10:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, this);
          }));
          function showSymbols(_x2, _x3) {
            return _showSymbols.apply(this, arguments);
          }
          return showSymbols;
        }();
        return WinPresenter;
      }(SlotPart), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "paylineView", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "secondsPerWin", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "maximumLines", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 4;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WinRules.ts", ['cc', './SymbolDefinition.ts'], function (exports) {
  var cclegacy, SymbolKind;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      SymbolKind = module.SymbolKind;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3fa30V3GFZD0odrhZO3NQ3d", "WinRules", undefined);

      /** One way of winning. Write a new class with this interface to add another one. */

      /** Matching symbols on a payline, starting at the left reel. Wilds replace regular symbols. */
      var PaylineRule = exports('PaylineRule', /*#__PURE__*/function () {
        function PaylineRule() {}
        var _proto = PaylineRule.prototype;
        _proto.findWins = function findWins(machine, outcome) {
          for (var lineIndex = 0; lineIndex < machine.paylines.length; lineIndex++) {
            var win = this.findBestWin(machine, outcome, lineIndex);
            if (win) {
              outcome.lineWins.push(win);
            }
          }
        }

        // A line that starts with wilds can win in two ways: with the wilds alone, or with the
        // first regular symbol and the wilds before it. The player gets the better one.
        ;

        _proto.findBestWin = function findBestWin(machine, outcome, lineIndex) {
          var rows = machine.paylines[lineIndex];
          var firstSymbol = outcome.grid.symbolAt(0, rows[0]);
          var mainSymbol = this.firstSymbolThatIsNotWild(machine, outcome.grid, rows);
          var wildWin = null;
          if (machine.symbols[firstSymbol].kind === SymbolKind.Wild) {
            wildWin = this.findWinOf(firstSymbol, machine, outcome, lineIndex);
          }
          var mainWin = null;
          if (mainSymbol >= 0 && machine.symbols[mainSymbol].kind === SymbolKind.Regular) {
            mainWin = this.findWinOf(mainSymbol, machine, outcome, lineIndex);
          }
          if (!wildWin) {
            return mainWin;
          }
          return mainWin && mainWin.amount > wildWin.amount ? mainWin : wildWin;
        };
        _proto.firstSymbolThatIsNotWild = function firstSymbolThatIsNotWild(machine, grid, rows) {
          for (var reel = 0; reel < rows.length; reel++) {
            var symbol = grid.symbolAt(reel, rows[reel]);
            if (machine.symbols[symbol].kind !== SymbolKind.Wild) {
              return symbol;
            }
          }
          return -1;
        }

        /** The win of one symbol on this line, or null when it does not pay. */;
        _proto.findWinOf = function findWinOf(symbol, machine, outcome, lineIndex) {
          var rows = machine.paylines[lineIndex];
          var matches = this.countMatches(symbol, machine, outcome.grid, rows);
          var multiplier = machine.symbols[symbol].multiplierFor(matches);
          if (multiplier === 0) {
            return null;
          }
          var positions = rows.slice(0, matches).map(function (row, reel) {
            return {
              reel: reel,
              row: row
            };
          });
          return {
            lineIndex: lineIndex,
            symbol: symbol,
            matches: matches,
            amount: multiplier * outcome.lineBet,
            positions: positions
          };
        };
        _proto.countMatches = function countMatches(symbol, machine, grid, rows) {
          var wildsHelp = machine.symbols[symbol].kind === SymbolKind.Regular;
          var matches = 0;
          while (matches < rows.length) {
            var shown = grid.symbolAt(matches, rows[matches]);
            var isWild = machine.symbols[shown].kind === SymbolKind.Wild;
            if (shown !== symbol && !(wildsHelp && isWild)) {
              break;
            }
            matches++;
          }
          return matches;
        };
        return PaylineRule;
      }());

      /** Enough scatters anywhere in the window pay a multiple of the total bet. */
      var ScatterRule = exports('ScatterRule', /*#__PURE__*/function () {
        function ScatterRule() {}
        var _proto2 = ScatterRule.prototype;
        _proto2.findWins = function findWins(machine, outcome) {
          var scatter = machine.indexOfKind(SymbolKind.Scatter);
          if (scatter < 0) {
            return;
          }
          var positions = outcome.grid.positionsOf(scatter);
          var multiplier = machine.symbols[scatter].multiplierFor(positions.length);
          if (multiplier > 0) {
            outcome.scatterWin = {
              amount: multiplier * outcome.totalBet,
              positions: positions
            };
          }
        };
        return ScatterRule;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WinStep.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports('wait', wait);
      cclegacy._RF.push({}, "2c084KPK7hHjLp59mZucVau", "WinStep", undefined);
      /**
       * Something the player watches or plays after the reels stop, such as winning lines or a bonus game.
       * Add it with SlotMachine.addWinStep. The machine waits until each step has finished.
       */
      /**
       * Waits in game time: `await wait(this.machine, 0.5)`. It pauses together with the component.
       * Use the machine and not `this`: when a component is removed, its waiting never ends.
       */
      function wait(component, seconds) {
        return new Promise(function (resolve) {
          return component.scheduleOnce(function () {
            return resolve();
          }, seconds);
        });
      }
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});